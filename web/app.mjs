import {createSession,transition,publicView,serializeSession,restoreSession,refreshSessionContent} from '../core/game-engine.mjs';
import {RoomClient} from '../core/room-client.mjs';
import {weeklyExperience,unlockedRewards,recommendGame} from '../core/retention.mjs';
import {track,exportAnalytics} from '../core/analytics.mjs';
import {paths,followups,endings} from './journey-copy.mjs';
import {games,stageNames,achievementNames} from './catalog.mjs';
import {localLibrary} from './local-library.mjs';
import {retiredPresentationIDs} from './presentation-retired.mjs';
import {translator,localized} from './i18n.mjs';
import {element as h,button,field} from './dom.mjs';
import {savePrivate,loadPrivate,erasePrivate} from './secure-store.mjs';

const reviewBuild = typeof __REVIEW_BUILD__ !== 'undefined' && __REVIEW_BUILD__;
const buildId = typeof __BUILD_ID__ !== 'undefined' ? __BUILD_ID__ : 'development';
const main = document.querySelector('#main');
const modal = document.querySelector('#modal');
const canvas = document.querySelector('#world');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const initialLanguage = navigator.language.startsWith('ar') ? 'ar' : 'en';
let data = {
  schemaVersion:2,
  preferences:{language:initialLanguage,sound:false,music:false,haptics:true,reduceMotion:false,theme:'auto',players:{husband:'',wife:''},relationshipAge:1,rounds:5,durationMinutes:5,level:5,partnerLevels:{husband:5,wife:5},mood:'surprise',preferredKinds:[],analyticsEnabled:false,starlight:false,excludedTags:[],preferredTags:[],endpoint:''},
  sessions:{},history:[],achievements:[],customCards:[],completedSessions:0,completedGames:[],
  keepsakes:[],events:[],eventMarks:[],
};
let library = [];
let tab = 'discover';
let selectedIndex = 0;
let session = null;
let roomClient = null;
let roomSnapshot = null;
let roomConnection = 'connected';
let pending = false;
let queuedUpdate = null;
let applyingUpdate = false;
let privateStateLoaded = false;
let saveQueue = Promise.resolve();
let toastTimer;
let temporalTimer;
let world;
let lastScene = '';
let revealProposal = null;
let memoryOrder = [];
let runtimePrivate = null;
let storageAvailable = true;
let soundContext;
let launchOverrides = {};
let privacyCovered = false;
const openedAt = Date.now();
const expiredSessionNotices = new Set();
const soundtrack = h('audio',{id:'ambient-audio',src:'./assets/audio/a-world-for-two.mp3',loop:true,preload:'none',hidden:true,'aria-hidden':'true'});
soundtrack.volume = 0.28;
document.body.append(soundtrack);

const preferences = () => data.preferences;
const language = () => preferences().language;
const t = key => translator(language())(key);
const loc = value => localized(value,language());
const say = (ar,en) => language() === 'ar' ? ar : en;
const selectedGame = () => games[selectedIndex];
const gameById = id => games.find(game => game.id === id);
const reducedMotion = () => preferences().reduceMotion || systemMotion.matches;
const fullAccess = () => reviewBuild;
const canPlay = game => !!game && (fullAccess() || game.free === true || game.free === 'preview');

function recordEvent(name, properties = {}, onceKey) {
  if (!preferences().analyticsEnabled || onceKey && data.eventMarks.includes(onceKey)) return;
  data.events = track(data.events, true, name, properties);
  if (onceKey) data.eventMarks = [...data.eventMarks,onceKey].slice(-1000);
}

function downloadFile(name, body, type) {
  const url = URL.createObjectURL(new Blob([body],{type}));
  const link = h('a',{href:url,download:name});
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}

function coverPrivate() {
  if (!session && !roomSnapshot) return;
  privacyCovered = true;
  document.body.dataset.privacy = 'true';
  modal.close();
  document.querySelector('#app').inert = true;
  let cover = document.querySelector('#privacy-cover');
  if (!cover) { cover = h('section',{id:'privacy-cover',className:'privacy-cover',role:'dialog','aria-modal':'true'}); document.body.append(cover); }
  cover.replaceChildren(h('img',{src:'./assets/brand-mark.svg',alt:'',width:64}),h('h1',{},say('وقتكم محفوظ','Your moment is private')),
    h('p',{},say('ارجعوا للجلسة لما يكون الجوال عند صاحب الدور.','Continue when the phone is with the current player.')),
    button(say('الجوال معي، نكمل','I have the phone — continue'),() => {
      privacyCovered=false; document.body.dataset.privacy='false'; document.querySelector('#app').inert=false; cover.remove(); render();
    },{className:'primary',id:'privacy-continue'}));
}

function toast(message) {
  const notifications = document.querySelector('#notifications');
  notifications.replaceChildren(h('div',{className:'toast',role:'status'},message));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => notifications.replaceChildren(),4500);
}

function feedback(finish = false) {
  if (preferences().haptics && navigator.vibrate) navigator.vibrate(finish ? [15,45,15] : 10);
  if (!preferences().sound) return;
  try {
    soundContext ??= new (window.AudioContext || window.webkitAudioContext)();
    void soundContext.resume();
    const notes = finish ? [392,494,587,784] : [440,554,659];
    notes.forEach((frequency,index) => {
      const oscillator = soundContext.createOscillator();
      const gain = soundContext.createGain();
      const start = soundContext.currentTime + index * 0.06;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001,start);
      gain.gain.exponentialRampToValueAtTime(0.05,start+0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001,start+0.35);
      oscillator.connect(gain).connect(soundContext.destination);
      oscillator.start(start);
      oscillator.stop(start+0.36);
    });
  } catch { /* Optional audio is unavailable in some browsers. */ }
}

async function updateAmbience(explicit = false) {
  if (!preferences().music || document.hidden) { soundtrack.pause(); return; }
  if (!soundtrack.paused) return;
  try { await soundtrack.play(); }
  catch {
    if (explicit && preferences().music && !document.hidden) {
      preferences().music = false;
      void persist();
      render();
      toast(t('musicUnavailable'));
    }
  }
}

function persist() {
  if (!storageAvailable) return Promise.resolve();
  const snapshot = typeof structuredClone==='function' ? structuredClone(data) : JSON.parse(JSON.stringify(data));
  saveQueue = saveQueue.catch(() => {}).then(() => savePrivate(snapshot)).catch(() => {
    storageAvailable = false;
    toast(language() === 'ar' ? 'الحفظ مو متاح بهالمتصفح. تقدرون تكملون هالجلسة، وخلو الصفحة مفتوحة.' : 'Saving is unavailable in this browser. You can keep playing this session while the page stays open.');
  });
  return saveQueue;
}

function saveSession() {
  if (!session) return;
  data.history = [...new Set(session.history)].slice(-5000);
  data.achievements = [...new Set([...data.achievements,...session.achievements])];
  if (session.status === 'active') data.sessions[session.gameId] = serializeSession(session);
  else {
    delete data.sessions[session.gameId];
    if (session.status === 'complete' && !data.completedGames.includes(session.id)) {
      data.completedSessions++;
      data.completedGames.push(session.id);
      data.completedGames = data.completedGames.slice(-500);
      const souvenir = publicView(session).keepsake;
      if (souvenir?.earned) data.keepsakes = [...data.keepsakes,{...souvenir,at:new Date().toISOString()}].slice(-50);
    }
  }
  return persist();
}

function activeView() {
  if (roomSnapshot) return roomSnapshot.state;
  if (!session) return null;
  return publicView(session,session.activeRole);
}

function currentRole(view) {
  return roomSnapshot?.room.role ?? view.activeRole;
}

function roleName(role,view = activeView()) {
  const name = view?.settings?.players?.[role] || preferences().players[role];
  const defaultName = role === 'husband' ? 'الزوج' : 'الزوجة';
  const translatedDefault = role === 'husband' ? 'Husband' : 'Wife';
  if (!name || name === defaultName || name === translatedDefault) return t(role);
  return name + ' · ' + t(role);
}

function applyAppearance() {
  document.documentElement.lang = language();
  document.documentElement.dir = language() === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.reduceMotion = String(reducedMotion());
  const light = preferences().theme === 'light' || preferences().theme === 'auto' && !systemDark.matches;
  document.body.classList.toggle('light-mode',light);
  document.body.classList.toggle('starlight',preferences().starlight && unlockedRewards(data.achievements).starlight);
  document.title = t('brand') + ' | ' + selectedGame().name.en;
  world?.setReducedMotion(reducedMotion());
}

function showModal(title,...children) {
  modal.replaceChildren(
    h('div',{className:'modal-header'},h('h2',{id:'modal-title'},title),button(t('close'),() => modal.close(),{className:'text-button'})),
    h('div',{className:'modal-content'},...children),
  );
  if (!modal.open) modal.showModal();
}

function renderChrome() {
  document.querySelector('#header').replaceChildren(
    button([h('img',{src:'./assets/brand-mark.svg',alt:''}),t('brand')],() => navigate('discover'),{className:'brand','aria-label':t('discover')}),
    h('div',{className:'header-controls'},
      button(language() === 'ar' ? 'English' : 'العربية',() => {
        preferences().language = language() === 'ar' ? 'en' : 'ar';
        void persist();
        render();
      },{className:'language-toggle',id:'language'}),
      button('♪',() => { preferences().sound = !preferences().sound; feedback(); void persist(); render(); },{className:'icon-button','aria-label':t('sound'),'aria-pressed':String(preferences().sound),id:'sound'}),
    ),
  );
  const banner = document.querySelector('#review-banner');
  banner.hidden = !reviewBuild;
  banner.textContent = t('review');
  document.querySelector('#navigation').setAttribute('aria-label',language() === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
  document.querySelector('#navigation').replaceChildren(...['discover','experiences','achievements','settings'].map(id =>
    button(t(id),() => navigate(id),{'aria-current':tab === id ? 'page' : undefined,id:'nav-'+id}),
  ));
}

function navigate(nextTab) {
  if (session?.status === 'active') saveSession();
  tab = nextTab;
  runtimePrivate = null;
  render();
  window.scrollTo({top:0,behavior:reducedMotion() ? 'instant' : 'smooth'});
}

function switchExperience(index) {
  selectedIndex = (index+games.length)%games.length;
  recordEvent('game_selected',{game:selectedGame().id});
  feedback();
  render();
}

function discoverView() {
  const game = selectedGame();
  const availability = game.free === true ? 'free' : game.free === 'preview' ? 'preview' : 'full';
  const startButton = button(t(canPlay(game) ? 'start' : 'startLocked'),() => canPlay(game) ? setupGame(game) : purchaseModal(),{className:'primary warm',id:'start-experience'});
  const lastSaved = Object.keys(data.sessions).filter(id => gameById(id)).at(-1);
  const copy = h('div',{className:'scene-copy'},
    h('h1',{},loc(game.name)),
    h('p',{className:'description'},loc(game.line)),
    h('div',{className:'scene-meta'},h('span',{className:'availability'},t(availability)),h('span',{},say('على راحتكم','At your own pace'))),
    h('div',{className:'cta-row'},startButton,data.sessions[game.id] ? button(t('resume'),() => resumeGame(game.id),{className:'secondary',id:'resume-experience'}) : null),
    lastSaved ? button(say('نكمّل جلستنا المحفوظة','Continue our saved session'),() => resumeGame(lastSaved),{className:'resume-ribbon',id:'resume-last'}) : null,
    h('div',{className:'scene-navigation'},
      button(t('previous'),() => switchExperience(selectedIndex-1),{className:'scene-switch'}),
      h('div',{className:'scene-pagination','aria-label':t('experiences')},...games.map((item,index) => button('',() => switchExperience(index),{'aria-label':loc(item.name),'aria-current':String(index === selectedIndex)}))),
      button(t('nextExperience'),() => switchExperience(selectedIndex+1),{className:'scene-switch'}),
    ),
  );
  const weekly = weeklyExperience();
  const weeklyGame = gameById(weekly.game) ?? gameById('story');
  const section = h('section',{className:'discover','aria-label':loc(game.name)},
    h('div',{className:'world-intro'},h('p',{className:'wordmark'},language() === 'ar' ? 'عالم خاص لشخصين' : 'A world for two'),h('p',{},t('slogan'))),copy,
    h('aside',{className:'weekly-invitation'},h('div',{},h('p',{className:'small muted'},say('دعوتكم هالأسبوع','Your invitation this week')),h('h2',{},loc(weekly.title))),
      button(say('لحظة لنا','A moment for us'),() => setupGame(weeklyGame,{preferredTags:weekly.tags}),{className:'secondary',id:'weekly-start'})),
  );
  let pointerStart = null;
  section.addEventListener('pointerdown',event => { if (!event.target.closest('button,a,input')) pointerStart = {x:event.clientX,y:event.clientY}; });
  section.addEventListener('pointerup',event => {
    if (!pointerStart) return;
    const difference = event.clientX-pointerStart.x;
    const vertical = Math.abs(event.clientY-pointerStart.y);
    pointerStart = null;
    if (Math.abs(difference)>65 && Math.abs(difference)>vertical*1.5) switchExperience(selectedIndex + (difference<0 ? 1 : -1));
  });
  return section;
}

function selectInput(options,value,attributes = {}) {
  const select = h('select',attributes,...options.map(option => h('option',{value:String(option.value)},option.label)));
  select.value = String(value);
  return select;
}

function checkbox(label,checked,onchange,attributes = {}) {
  return h('label',{className:'toggle'},h('span',{},label),h('input',{type:'checkbox',checked,onchange,...attributes}));
}

function setupGame(game, overrides = {}) {
  if (!canPlay(game)) return purchaseModal();
  launchOverrides = overrides;
  if (data.sessions[game.id]) {
    showModal(loc(game.name),button(say('نكمل جلستنا','Continue our session'),()=>{modal.close();resumeGame(game.id);},{className:'primary'}),button(say('ابدأ اللعب من جديد','Start a new session'),()=>{modal.close();launchGame(game);},{className:'secondary'}));
    return;
  }
  launchGame(game);
}

function sessionPreferencesPanel() {
  const husband = h('input',{value:preferences().players.husband,maxLength:40,placeholder:t('husband'),autocomplete:'off',id:'husband-name'});
  const wife = h('input',{value:preferences().players.wife,maxLength:40,placeholder:t('wife'),autocomplete:'off',id:'wife-name'});
  const age = selectInput(t('ages').map((label,index) => ({value:index+1,label})),preferences().relationshipAge,{id:'relationship-age'});
  const level = selectInput([1,2,3,4,5].map(value => ({value,label:value+' · '+loc(stageNames[value-1])})),preferences().level,{id:'comfort-level'});
  const partnerLevel = selectInput([1,2,3,4,5].map(value => ({value,label:value+' · '+loc(stageNames[value-1])})),preferences().partnerLevels?.wife ?? preferences().level,{id:'partner-comfort'});
  const mood = selectInput([{value:'surprise',label:say('على ذوق اللحظة','Let the evening unfold')},{value:'playful',label:say('ضحك وتحديات','Laughter and activity')},{value:'calm',label:say('هدوء وسوالف','Quiet conversation')}],preferences().mood,{id:'session-mood'});
  function capturePreferences() {
    preferences().players = {husband:husband.value.trim(),wife:wife.value.trim()};
    preferences().relationshipAge = Number(age.value);
    preferences().durationMinutes = 0;
    preferences().rounds = 60;
    preferences().level = Number(level.value);
    preferences().maxStage = Number(level.value);
    preferences().partnerLevels = {husband:Number(level.value),wife:Number(partnerLevel.value)};
    preferences().mood = mood.value;
  }
  const form = h('form',{id:'session-preferences'},
    h('div',{className:'two-cols'},field(say('اسم الزوج (اختياري)','Husband’s name (optional)'),husband),field(say('اسم الزوجة (اختياري)','Wife’s name (optional)'),wife)),
    field(t('length'),age),
    field(say('أعلى مستوى يناسب الزوج','Husband’s comfort ceiling'),level),
    field(say('أعلى مستوى يناسب الزوجة','Wife’s comfort ceiling'),partnerLevel),
    h('p',{className:'small muted'},say('نمشي على المستوى الأقل بينكم، والتخطي متاح دائمًا.','We follow the lower of your two limits. Skipping is always available.')),
    field(say('جو الليلة','Tonight’s mood'),mood),
    h('button',{type:'submit',className:'secondary',id:'save-session-preferences'},t('save'))
  );
  form.addEventListener('submit',event => {
    event.preventDefault();
    capturePreferences();
    void persist();
    toast(t('saved'));
  });
  return h('div',{className:'settings-section'},h('h2',{},say('تخصيص الجلسة','Session preferences')),form);
}

function sessionSettings(game) {
  return {
    ...preferences(),
    ...launchOverrides,
    durationMinutes:0,
    rounds:60,
    untimed:true,
    journeyEnabled:true,
    players:{husband:preferences().players.husband || t('husband'),wife:preferences().players.wife || t('wife')},
    maxStage:!fullAccess() && game.id === 'story' ? 1 : game.id === 'afterhours' ? preferences().level : 5,
  };
}

function launchGame(game) {
  try {
    const available = fullAccess() ? library : library.filter(card => card.premium !== true);
    const custom = data.customCards.filter(card => card.game === game.id);
    session = createSession(game.id,sessionSettings(game),[...available,...custom],data.history);
    recordEvent('session_started',{game:game.id,rounds:session.rounds});
    tab = 'play';
    selectedIndex = games.indexOf(game);
    memoryOrder = [];
    revealProposal = null;
    runtimePrivate = null;
    saveSession();
    feedback();
    render();
  } catch (error) { showError(error); }
}

function resumeGame(id) {
  const game = gameById(id);
  if (!game) return navigate('discover');
  if (!canPlay(game)) return purchaseModal();
  try {
    session = refreshSessionContent(data.sessions[id],library,retiredPresentationIDs);
    if (!fullAccess() && session.deck.some(card => card.premium === true)) return purchaseModal();
    if (session.status !== 'active') throw new Error('Finished session');
    selectedIndex = games.indexOf(game);
    tab = 'play';
    runtimePrivate = null;
    memoryOrder = [];
    render();
    recordEvent('session_resumed',{game:id});
    if (!['hidden','doors','path-choice'].includes(session.phase)) coverPrivate();
    void persist();
  } catch {
    delete data.sessions[id];
    void persist();
    toast(language() === 'ar' ? 'ما قدرنا نفتح الجلسة المحفوظة. ابدأوا جلسة جديدة.' : 'We could not open the saved session. Start a new one.');
    render();
  }
}

function showError(error) {
  const keys = {NO_CONTENT:language() === 'ar' ? 'ما فيه محتوى كافي لهالخيارات. جرّبوا مستوى أعلى أو مواضيع أكثر.' : 'There is not enough content for these settings. Try more topics or a higher level.',WRONG_ROLE:language() === 'ar' ? 'الدور على الطرف الثاني الحين.' : 'It is your partner’s turn.',TIMER_RUNNING:t('timerReady'),REVEAL_PENDING:t('waiting'),STALE_EVENT:t('reconnect'),CONSENT_REQUIRED:language() === 'ar' ? 'نحتاج موافقة الطرفين أول.' : 'Both partners need to agree first.'};
  toast(keys[error.code] ?? (error.name === 'RoomError' ? t('roomError') : t('error')));
}

async function dispatch(event) {
  if (pending) return;
  const view = activeView();
  if (!view) return;
  pending = true;
  try {
    const action = {...event,role:roomSnapshot ? roomSnapshot.room.role : view.activeRole,now:Date.now()};
    if (roomClient) {
      try { roomSnapshot = await roomClient.send(action); }
      catch (error) {
        if (error.status === 409) roomSnapshot = await roomClient.getState();
        throw error;
      }
    } else {
      session = transition(session,action);
      saveSession();
    }
    runtimePrivate = null;
    const next = activeView();
    const base = {game:view.gameId,stage:view.stage,elapsedSeconds:(Date.now()-view.startedAt)/1000};
    if (event.type === 'reveal' || event.type === 'choose-door') recordEvent('first_reveal_completed',base,view.id+'-reveal');
    if (event.type === 'skip') recordEvent('card_skipped',base);
    if (['done','next'].includes(event.type)) {
      recordEvent('first_interaction_completed',base,view.id+'-interaction');
      if (view.current?.kind === 'action') recordEvent('challenge_completed',base);
      if (next.stage !== view.stage || next.status === 'complete') recordEvent('stage_completed',base,view.id+'-stage-'+view.stage);
    }
    if (next.status === 'complete') recordEvent('session_completed',{...base,rounds:next.score.completed},view.id+'-complete');
    if (next.status === 'ended') recordEvent('session_abandoned',base,view.id+'-ended');
    for (const id of next.achievements) if (!view.achievements.includes(id)) recordEvent('achievement_unlocked',{game:view.gameId,achievement:id});
    if (!roomClient) void persist();
    if (event.type === 'next' || event.type === 'done' || event.type === 'skip') memoryOrder = [];
    feedback(activeView()?.status === 'complete');
    render();
    main.querySelector('[data-focus]')?.focus({preventScroll:true});
  } catch (error) { showError(error); }
  finally { pending = false; }
}

function islandMap(view) {
  return h('div',{className:'island-map','aria-label':loc(stageNames[view.stage-1])},...stageNames.map((name,index) =>
    h('div',{className:'island-node '+(view.stage === index+1 ? 'active ' : '')+(view.stageProgress.unlocked<index+1 ? 'locked' : '')},h('i',{'aria-hidden':'true'},view.stageProgress.completed.includes(index+1) ? '✓' : String(index+1)),h('span',{},loc(name))),
  ));
}

function turnInstruction(gameId) {
  const instructions = {
    mind:['صاحب الدور يختار بالسر، والطرف الثاني يخمّن بعده.','Choose secretly. Your partner will guess next.'],
    sync:['كل واحد يختار لحاله. ما تنكشف الإجابات إلا بعد اختياركم الاثنين.','Each choose privately. Answers stay hidden until you both choose.'],
    lines:['صاحب الدور يبدأ الكتابة، وبعده الطرف الثاني يكمل عبارته.','The current player writes first. Your partner follows.'],
    moments:['صاحب الدور يضيف ذكرى وتاريخها، وبعده شريكه.','The current player adds a memory and date, then their partner does.'],
    messages:['صاحب الدور يكتب رسالته، وبعده الطرف الثاني يكتب رسالته.','The current player writes their message first, then their partner writes.'],
    unspoken:['صاحب الدور يشوف التحدي ويمثّله، وشريكه يخمّن بدون ما يشوفه.','The current player reads the clue and acts it out. Their partner guesses without seeing it.'],
  };
  const fallback=['صاحب الدور يفتح البطاقة ويبدأ بالرد أو تنفيذ المطلوب.','The current player opens the prompt and starts the response or activity.'];
  return (instructions[gameId] ?? fallback)[language() === 'ar' ? 0 : 1];
}

function hiddenView(view) {
  const mayReveal = view.availableActions.includes('reveal');
  return h('div',{className:'reveal-scene'},
    button(roleName(view.activeRole,view),() => dispatch({type:'reveal'}),{className:'reveal-object',id:'reveal-card',disabled:!mayReveal,'data-focus':true,'aria-label':t('reveal')+' · '+roleName(view.activeRole,view)}),
    h('p',{},mayReveal ? t('hidden') : t('waitingPartner')),
    mayReveal ? h('p',{className:'small'},turnInstruction(view.gameId)) : null,
  );
}

function promptView(view) {
  if (!view.current) return null;
  return h('div',{className:'prompt-surface',id:'visible-prompt'},
    h('h2',{},loc(view.current.title)),
    h('p',{className:'prompt-text',id:'prompt-text','data-focus':true,tabIndex:-1},loc(view.current.text)),
  );
}

function choiceView(view) {
  const guessing = view.phase === 'guess';
  const owner = roomSnapshot ? roomSnapshot.room.role === view.activeRole : true;
  return h('div',{},
    guessing ? h('p',{className:'game-note'},t('guess')) : null,
    h('div',{className:'options-grid'},...(view.current?.options ?? []).map(option =>
      button(loc(option.label),() => dispatch({type:guessing ? 'guess' : 'answer',value:option.id}),{className:'option',disabled:!owner,'data-option':option.id}),
    )),
  );
}

function answerForm(view) {
  if (!view.availableActions.includes('answer')) return h('p',{className:'game-note'},t('waitingPartner'));
  const text = h('textarea',{maxLength:view.gameId === 'moments' ? 240 : 2000,required:true,placeholder:view.gameId === 'messages' ? t('writeMessage') : t('answer'),id:'answer-text',autocomplete:'off'});
  const date = h('input',{type:'date',required:true,id:'memory-date',max:new Date().toISOString().slice(0,10)});
  const form = h('form',{className:'answer-form'},
    text,
    view.gameId === 'moments' ? field(t('memoryDate'),date,language() === 'ar' ? 'تاريخ تقريبي يكفي. كل واحد يكتب ذكرى وتاريخها.' : 'An approximate date is fine. Each add one memory and its date.') : null,
    view.gameId === 'messages' ? h('p',{className:'game-note'},t('privateNotice')) : null,
    h('button',{type:'submit',className:'primary',id:'submit-answer'},t('submit')),
  );
  form.addEventListener('submit',event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    void dispatch({type:'answer',value:view.gameId === 'moments' ? {label:text.value,date:date.value} : text.value});
    text.value = '';
  });
  return form;
}

function answerLabel(value,view) {
  if (typeof value === 'object') return [value?.label,value?.date].filter(Boolean).join(' · ');
  const option = view.current?.options?.find(item => item.id === value);
  return option ? loc(option.label) : String(value ?? '');
}

function resultView(view) {
  const answers = view.result?.answers ?? view.answers;
  const match = view.result?.match ?? view.result?.correct;
  return h('div',{},
    typeof match === 'boolean' ? h('p',{className:'match-title'},t(match ? 'matched' : 'different')) : null,
    Object.keys(answers ?? {}).length ? h('div',{className:'result-comparison'},...['husband','wife'].filter(role => answers[role] !== undefined).map(role =>
      h('section',{className:'answer-result'},h('h3',{},roleName(role,view)),h('p',{},answerLabel(answers[role],view))),
    )) : null,
    ['mind','sync'].includes(view.gameId) ? h('p',{className:'game-note'},t('compatibility')) : null,
    view.gameId === 'mind' ? h('p',{className:'streak-display'},say('نقاطكم','Your points')+' · '+view.points+' · '+say('متتالية','streak')+' '+view.streak) : null,
    view.availableActions.includes('bonus') ? button(say('نفتح جولة إضافية؟','Add an encore round?'),() => dispatch({type:'bonus'}),{className:'secondary',id:'bonus-round'}) : null,
    view.gameId === 'lines' ? h('div',{className:'followup-options'},h('p',{className:'small muted'},say('وين نأخذ السالفة؟ اختياري','Where shall this conversation go? Optional')),
      ...Object.entries(followups).map(([path,copy]) => button(loc(copy.title),() => dispatch({type:'choose-followup',path}),{className:'secondary','data-followup':path,disabled:!view.availableActions.includes('choose-followup')}))) : null,
  );
}

function orderView(view) {
  if (!memoryOrder.length) memoryOrder = view.memories.map(memory => memory.role);
  const move = (index,direction) => {
    const other = index+direction;
    if (other<0 || other>=memoryOrder.length) return;
    [memoryOrder[index],memoryOrder[other]] = [memoryOrder[other],memoryOrder[index]];
    render();
  };
  return h('div',{},
    h('p',{className:'game-note'},t('orderMemories')),
    h('div',{className:'timeline-items'},...memoryOrder.map((role,index) => {
      const memory = view.memories.find(item => item.role === role);
      return h('div',{className:'timeline-item'},h('p',{},memory?.label ?? roleName(role,view)),h('div',{className:'order-controls'},button(t('moveUp'),() => move(index,-1),{disabled:index===0}),button(t('moveDown'),() => move(index,1),{disabled:index===memoryOrder.length-1})));
    })),
    button(t('checkOrder'),() => dispatch({type:'order',value:memoryOrder}),{className:'primary',disabled:!view.availableActions.includes('order')}),
  );
}

function messagesWaiting(view) {
  const agreed = view.revealAt !== null;
  const proposal = Object.values(view.revealProposals).find(value => value !== null);
  const controls = [];
  if (proposal && !agreed) {
    controls.push(h('p',{className:'game-note'},new Date(proposal).toLocaleTimeString(language(),{hour:'2-digit',minute:'2-digit'})));
    controls.push(button(language() === 'ar' ? 'موافق على نفس الوقت' : 'Agree to this time',() => dispatch({type:'set-reveal-time',revealAt:proposal}),{className:'primary'}));
  } else if (!agreed) {
    controls.push(h('div',{className:'inline-options'},...[{key:'now',offset:10000},{key:'oneMinute',offset:60000},{key:'fiveMinutes',offset:300000}].map(option => button(t(option.key),() => {
      revealProposal = Date.now()+option.offset;
      void dispatch({type:'set-reveal-time',revealAt:revealProposal});
    },{className:'secondary'}))));
  }
  if (agreed) {
    controls.push(h('p',{className:'timer-display','data-reveal-countdown':String(view.revealAt)},''));
    controls.push(button(t('compare'),() => dispatch({type:'reveal-messages'}),{className:'primary',disabled:Date.now()<view.revealAt,id:'reveal-messages'}));
  }
  return h('div',{className:'prompt-surface'},h('h2',{},t('revealTime')),h('p',{className:'muted'},t('waiting')),...controls);
}

function roomStatus() {
  if (!roomSnapshot) return null;
  return h('div',{className:'room-state'},h('span',{},t(roomConnection)),h('strong',{className:'room-code',dir:'ltr'},roomSnapshot.room.code),h('span',{},roleName(roomSnapshot.room.role)),button(t('leaveRoom'),() => endRoom(),{className:'text-button'}));
}

function gameView() {
  const view = activeView();
  if (!view) { tab = 'discover'; return discoverView(); }
  const game = gameById(view.gameId);
  if (view.status !== 'active') return completionView(view,game);
  const actions = new Set(view.availableActions);
  const content = [];
  if (view.phase === 'path-choice') {
    content.push(h('div',{className:'path-choice'},h('p',{className:'small muted'},say('جسر للجزيرة الجاية','A bridge to the next island')),
      h('h2',{},say('كيف نكمل حكايتنا؟','Where shall our story go?')),...Object.entries(paths).map(([path,copy]) =>
        button([h('strong',{},loc(copy.title)),h('span',{},loc(copy.line))],() => dispatch({type:'choose-path',path}),{className:'path-option','data-path':path,disabled:!actions.has('choose-path')}))));
  } else if (view.phase === 'doors') {
    content.push(h('p',{className:'turn-label'},roleName(view.role,view)+' · '+t('chooseDoor')),
      h('div',{className:'door-choices'},...view.doors.map((door,index) => button(door.rare ? say('باب النجمة','Starlight door') : loc(paths[door.path ?? ['play','heart','wonder'][index]].title),() => dispatch({type:'choose-door',door:door.id}),{className:'door-choice'+(door.rare?' rare':''),disabled:!actions.has('choose-door'),'data-door':door.id}))),
    );
  } else if (view.phase === 'hidden') content.push(hiddenView(view));
  else {
    content.push(h('p',{className:'turn-label'},t('turn')+' '+roleName(view.activeRole,view)));
    if (view.current && !(view.gameId === 'unspoken' && ['timer-running','timer-done'].includes(view.phase))) content.push(promptView(view));
    if (['answer','second-answer','guess'].includes(view.phase)) {
      if (['mind','sync'].includes(view.gameId) || view.current?.kind === 'choice') content.push(choiceView(view));
      else if (['lines','moments','messages'].includes(view.gameId)) content.push(answerForm(view));
    }
    if (view.phase === 'ordering') content.push(orderView(view));
    if (view.phase === 'consent') content.push(h('p',{className:'game-note'},t('adults')),button(language() === 'ar' ? 'مرتاح، موافق' : 'Comfortable, I agree',() => dispatch({type:'consent'}),{className:'primary',disabled:!actions.has('consent')}));
    if (view.phase === 'timer-ready') content.push(h('p',{className:'game-note'},t('timerReady')),button(t('timerStart'),() => dispatch({type:'start-timer'}),{className:'primary',disabled:!actions.has('start-timer'),id:'start-timer'}));
    if (view.timer && ['timer-running','timer-done'].includes(view.phase)) {
      content.push(h('div',{className:'timer-ring'},h('p',{className:'timer-display','data-deadline':String(view.timer.deadline)},Math.max(0,Math.ceil((view.timer.deadline-Date.now())/1000)))));
    }
    if (view.phase === 'result') content.push(resultView(view));
    if (view.phase === 'followup') content.push(h('div',{className:'followup-scene'},h('h2',{},loc(followups[view.followup].title)),h('p',{},loc(followups[view.followup].line))));
    if (view.phase === 'reveal-wait') content.push(messagesWaiting(view));
  }
  const actionButtons = [];
  if (actions.has('judge')) actionButtons.push(button(t('success'),() => dispatch({type:'judge',success:true}),{className:'primary'}),button(t('noGuess'),() => dispatch({type:'judge',success:false}),{className:'secondary'}));
  if (actions.has('done')) actionButtons.push(button(t('done'),() => dispatch({type:'done'}),{className:'primary',id:'done-card'}));
  if (actions.has('next')) actionButtons.push(button(t('next'),() => dispatch({type:'next'}),{className:'primary',id:'next-round'}));
  if (actions.has('skip')) actionButtons.push(button(t('skip'),() => dispatch({type:'skip'}),{className:'secondary',id:'skip-card'}));
  const section = h('section',{className:'game-page mode-'+view.gameId,id:'game-page'},
    roomStatus(),
    h('div',{className:'game-heading'},h('h1',{},loc(game.name)),h('span',{className:'round-label'},(view.roundIndex+1)+' / '+view.rounds)),
    view.sessionDeadline ? h('p',{className:'game-note','data-session-deadline':String(view.sessionDeadline)},'') : null,
    h('div',{className:'progress-track',role:'progressbar','aria-valuenow':view.roundIndex+1,'aria-valuemin':0,'aria-valuemax':view.rounds,'aria-label':loc(game.name)},h('span',{style:'width:'+((view.roundIndex+1)/view.rounds*100)+'%'})),
    view.gameId === 'story' ? islandMap(view) : null,
    h('div',{className:'play-space'},...content,h('div',{className:'game-actions'},...actionButtons),
      view.gameId === 'mind' ? h('p',{className:'game-note'},t('score')+' · '+view.score.matches+' / '+view.score.attempts) : null,
      h('div',{className:'game-footer'},button(t('end'),() => endModal(),{className:'text-button'}),view.gameId === 'messages' ? button(t('deleteMessages'),() => dispatch({type:'delete-messages'}),{className:'text-button'}) : null),
    ),
  );
  return section;
}

function completionView(view,game) {
  const souvenir = view.keepsake;
  const suggested = gameById(recommendGame(data.keepsakes,games.filter(canPlay).map(game => game.id)));
  return h('section',{className:'page'},h('div',{className:'completion'},
    h('p',{className:'muted'},loc(game.name)),h('h1',{},t(view.status === 'complete' ? 'complete' : 'ended')),
    h('p',{className:'score-number'},String(view.score.completed)),h('p',{className:'muted'},language() === 'ar' ? 'لحظات عشتوها سوا' : 'moments shared together'),
    souvenir?.earned ? h('div',{className:'keepsake'},h('div',{className:'constellation constellation-'+souvenir.constellation,'aria-hidden':'true'},...Array.from({length:5},() => h('i'))),
      h('p',{className:'ending-copy'},loc(endings[souvenir.path])),h('p',{className:'small muted'},say('تذكاركم يحمل عدد اللحظات فقط؛ أسماءكم وإجاباتكم تبقى لكم.','Your keepsake records shared moments. It contains no names or private answers.')),
      button(say('نحفظ تذكار الليلة','Save tonight’s keepsake'),() => downloadFile('between-us-keepsake.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><rect width="1080" height="1080" fill="#101c35"/><path d="M200 500L370 320L560 450L760 260L890 490" stroke="#91c9e8" stroke-width="2" fill="none"/>${[[200,500],[370,320],[560,450],[760,260],[890,490]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#ff9270"/>`).join('')}<text x="540" y="720" fill="#f8f4ea" text-anchor="middle" font-family="sans-serif" font-size="54">A World for Two</text><text x="540" y="810" fill="#91c9e8" text-anchor="middle" font-family="sans-serif" font-size="34">${souvenir.moments} shared moments</text></svg>`,'image/svg+xml'),{className:'secondary',id:'save-keepsake'})) : null,
    view.status === 'complete' && view.score.completed > 0 ? h('p',{className:'reward-note'},say('فتحتوا إضاءة النجوم في إنجازاتنا.','You unlocked Starlight in Achievements.')) : null,
    h('div',{className:'game-actions'},button(t('again'),() => setupGame(game),{className:'primary warm'}),button(t('backDiscover'),() => { session = null; navigate('discover'); },{className:'secondary'})),
    suggested ? button(say('المرة الجاية: ','Next time: ')+loc(suggested.name),() => { session=null; selectedIndex=games.indexOf(suggested);navigate('discover'); },{className:'text-button',id:'recommended-game'}) : null,
  ));
}

function endModal() {
  showModal(t('end'),h('p',{className:'muted'},t('endConfirm')),
    !roomSnapshot ? button(t('saveExit'),async () => { await saveSession(); modal.close(); tab='experiences'; session=null; render(); },{className:'secondary'}) : null,
    button(t('end'),async () => { modal.close(); if (roomClient) await endRoom(); else await dispatch({type:'end'}); },{className:'primary'}),
  );
}

function purchaseModal() {
  recordEvent('paywall_viewed',{game:selectedGame().id}); void persist();
  showModal(t('purchase'),h('div',{className:'purchase-art','aria-hidden':true},h('span'),h('span')),
    h('p',{className:'prompt-text'},t('purchaseLine')),
    h('div',{className:'access-comparison'},h('section',{},h('h3',{},say('نبدأ مجانًا','Start for free')),h('p',{},say('جرّبوا سوا وآخر السهرة مجانًا ببطاقات مختارة.','Try Together and After Hours with a selection of free cards.'))),h('section',{},h('h3',{},say('عالمكم كامل','Your whole world')),h('p',{},say('محتوى سوا وآخر السهرة كاملًا. شراء مرة واحدة، بدون اشتراك.','All Together and After Hours content. One purchase, no subscription.')))),
    h('p',{className:'notice'},t('proposed')),
    h('p',{className:'muted'},t('noPurchaseWeb')),
    h('p',{className:'small muted'},t('futurePacks')),
    h('div',{className:'legal-links'},h('a',{href:'./terms.html',target:'_blank',rel:'noopener'},t('terms')),h('a',{href:'./privacy.html',target:'_blank',rel:'noopener'},t('privacy'))),
  );
}

function experiencesView() {
  const saved = Object.keys(data.sessions).map(id => gameById(id)).filter(Boolean);
  return h('section',{className:'page'},h('div',{className:'page-top'},h('h1',{},t('experiences'))),
    h('div',{className:'page-surface'},saved.length ? h('div',{className:'session-list'},...saved.map(game => h('div',{className:'session-row'},h('div',{},h('h2',{},loc(game.name)),h('p',{className:'muted small'},t('resume'))),button(t('resume'),() => resumeGame(game.id),{className:'secondary'})))) : h('p',{className:'muted'},t('noSession')),
      h('div',{className:'settings-section'},h('h2',{},t('custom')),h('p',{className:'muted small'},String(data.customCards.length)+' '+(language() === 'ar' ? 'بطاقات على ذوقكم' : 'cards of your own')),button(t('createCard'),customCardModal,{className:'secondary'}),...data.customCards.map(card => h('div',{className:'session-row'},h('p',{},loc(card.title)),button(t('delete'),() => { data.customCards = data.customCards.filter(item => item.id !== card.id); void persist(); render(); },{className:'text-button'})))),
    ),
  );
}

function customCardModal() {
  const title = h('input',{maxLength:80,required:true,id:'custom-title'});
  const englishTitle = h('input',{maxLength:80,required:true,id:'custom-title-en',dir:'ltr'});
  const arabic = h('textarea',{maxLength:1000,required:true,id:'custom-ar',dir:'rtl'});
  const english = h('textarea',{maxLength:1000,required:true,id:'custom-en',dir:'ltr'});
  const gameSelect = selectInput(games.filter(game => ['story','lines','timed','afterhours'].includes(game.id)).map(game => ({value:game.id,label:loc(game.name)})),'story');
  const level = selectInput(stageNames.map((name,index) => ({value:index+1,label:loc(name)})),1);
  const form = h('form',{},field(t('cardTitle')+' · العربية',title),field(t('cardTitle')+' · English',englishTitle),field(t('arabic'),arabic),field(t('english'),english),h('div',{className:'two-cols'},field(t('experiences'),gameSelect),field(t('level'),level)),h('button',{type:'submit',className:'primary'},t('save')));
  form.addEventListener('submit',event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const id = 'custom-'+crypto.randomUUID();
    data.customCards.push({id,game:gameSelect.value,stage:Math.max(gameSelect.value === 'afterhours' ? 3 : 1,Number(level.value)),age:0,kind:gameSelect.value === 'lines' ? 'prompt' : gameSelect.value === 'timed' ? 'action' : 'question',title:{ar:title.value.trim(),en:englishTitle.value.trim()},text:{ar:arabic.value.trim(),en:english.value.trim()},tags:['custom'],role:'either',premium:false});
    void persist();
    modal.close();
    render();
  });
  showModal(t('createCard'),h('p',{className:'notice'},t('privateNotice')),form);
}

function achievementsView() {
  const aliases = {'same-wave':'in-sync','discover-us':'discovery'};
  const earned = new Set(data.achievements.map(id => aliases[id] ?? id));
  const badgeSymbols = {'first-story':'✧','in-sync':'⇄','different-night':'☾','ten-moments':'10','discovery':'◇','new-story':'↗'};
  const earnedCount = Object.keys(achievementNames).filter(id => earned.has(id)).length;
  const total = Object.keys(achievementNames).length;
  const badges = Object.entries(achievementNames).map(([id,name]) => {
    const completed = earned.has(id);
    const description = completed
      ? (language() === 'ar' ? 'عشتوها سوا' : 'Shared together')
      : achievementHint(id);
    return h('section',{className:'achievement '+(completed ? '' : 'locked')},
      h('div',{className:'achievement-orb','aria-hidden':true},badgeSymbols[id] ?? '✧'),
      h('h2',{},loc(name)),
      h('p',{className:'small muted'},description),
      h('span',{className:'achievement-status'},completed ? say('✓ تم الإنجاز','✓ Unlocked') : say('لم يُفتح بعد','Not yet unlocked')),
    );
  });
  return h('section',{className:'page'},
    h('div',{className:'page-top'},h('h1',{},t('achievements'))),
    h('div',{className:'page-surface'},
      h('div',{className:'achievement-summary'},
        h('p',{className:'muted'},say('ذكرياتكم وإنجازاتكم تتجمع هنا.','Your shared milestones live here.')),
        h('p',{className:'achievement-count'},say('الإنجازات المفتوحة','Unlocked achievements')+' · '+earnedCount+' / '+total),
        h('div',{className:'achievement-progress',role:'progressbar','aria-label':say('الإنجازات المفتوحة','Unlocked achievements'),'aria-valuemin':'0','aria-valuemax':String(total),'aria-valuenow':String(earnedCount)},h('span',{style:'width:'+(earnedCount/total*100)+'%'})),
      ),
      unlockedRewards(data.achievements).starlight ? checkbox(say('إضاءة النجوم — مكافأتكم','Starlight — your reward'),preferences().starlight,event => {preferences().starlight=event.target.checked;void persist();render();},{id:'starlight-reward'}) : null,
      unlockedRewards(data.achievements).hiddenPath ? h('p',{className:'reward-note'},say('تطابقاتكم فتحت دعوة لليلة اكتشاف جديدة.', 'Your shared choices unlocked a discovery invitation.'),button(say('نبدأ تحدي اكتشاف','Start a discovery challenge'),()=>setupGame(gameById('story'),{preferredTags:['adventure'],rounds:5}),{className:'secondary'})) : null,
      h('div',{className:'achievement-list'},...badges),
    ),
  );
}

function achievementHint(id) {
  const hints = {
    'first-story':['أكملوا أول رحلة في حكايتنا','Complete your first story journey'],
    'in-sync':['تطابقوا في ثلاث اختيارات بجلسة واحدة','Match three choices in one session'],
    'different-night':['أكملوا أول تجربة','Complete your first experience'],
    'ten-moments':['أكملوا عشر بطاقات في جلسة واحدة','Complete ten cards in one session'],
    'discovery':['أكملوا جلسة على بالك','Complete an On Your Mind session'],
    'new-story':['ختموا حكايتكم واختاروا وقتًا لحكاية ثانية','Finish a story and make room for another'],
  };
  return hints[id][language() === 'ar' ? 0 : 1];
}

function settingsView() {
  const change = (key,value) => { preferences()[key]=value; void persist(); render(); };
  const languageSelect = selectInput([{value:'ar',label:'العربية'},{value:'en',label:'English'}],language(),{onchange:event => change('language',event.target.value)});
  const themeSelect = selectInput(['auto','dark','light'].map(value => ({value,label:t(value)})),preferences().theme,{onchange:event => change('theme',event.target.value)});
  return h('section',{className:'page'},h('div',{className:'page-top'},h('h1',{},t('settings'))),h('div',{className:'page-surface'},
    h('div',{className:'settings-section'},field(t('language'),languageSelect),field(t('theme'),themeSelect),checkbox(t('sound'),preferences().sound,event => change('sound',event.target.checked)),checkbox(t('music'),preferences().music,event => { change('music',event.target.checked); void updateAmbience(true); }),checkbox(t('haptics'),preferences().haptics,event => change('haptics',event.target.checked)),checkbox(t('motion'),preferences().reduceMotion,event => change('reduceMotion',event.target.checked))),
    h('div',{className:'settings-section'},h('h2',{},t('topics')),...['travel','memories','closeness','dreams'].map(tag => checkbox(t(tag),preferences().excludedTags.includes(tag),event => {
      const tags = new Set(preferences().excludedTags);
      event.target.checked ? tags.add(tag) : tags.delete(tag);
      preferences().excludedTags = [...tags];
      void persist();
    }))),
    h('div',{className:'settings-section'},h('h2',{},language() === 'ar' ? 'مواضيع نحبها أكثر' : 'Topics we enjoy most'),...['memories','romance','plans','support'].map(tag => checkbox(t(tag === 'support' ? 'careTopic' : tag),preferences().preferredTags.includes(tag),event => {
      const tags = new Set(preferences().preferredTags);
      if (event.target.checked) tags.add(tag);
      else tags.delete(tag);
      preferences().preferredTags = [...tags];
      void persist();
    }))),
    sessionPreferencesPanel(),
    h('div',{className:'settings-section'},h('h2',{},t('privacy')),h('p',{className:'muted small'},t('privacyBody')),h('p',{className:'muted small'},t('offline')),button(t('clearHistory'),() => { data.history=[]; void persist(); toast(t('saved')); },{className:'secondary'}),button(t('clearData'),eraseModal,{className:'secondary'})),
    h('div',{className:'settings-section'},checkbox(say('سجل تجربة اختياري على هذا الجهاز','Optional experience log on this device'),preferences().analyticsEnabled,event=>{preferences().analyticsEnabled=event.target.checked;if(!event.target.checked){data.events=[];data.eventMarks=[];}void persist();render();},{id:'analytics-consent'}),
      h('p',{className:'small muted'},say('يسجل بدء الجلسات وإكمالها والتخطي فقط. بدون أسماء أو إجابات، ولا يرسل أي بيانات. تقدرون تصدّرونه للمشاركة باختياركم أو تحذفونه بإيقاف الخيار.','Records gameplay events such as starting, completing and skipping. No names or answers; nothing is sent. Export it only if you choose to share it, or turn this off to delete it.')),
      preferences().analyticsEnabled ? button(say('تصدير سجل التجربة','Export experience log'),()=>downloadFile('between-us-experience.json',JSON.stringify(exportAnalytics(data.events),null,2),'application/json'),{className:'secondary',id:'export-analytics'}) : null),
    h('div',{className:'legal-links'},...['privacy','terms','support'].map(id => h('a',{href:'./'+id+'.html',target:'_blank',rel:'noopener'},t(id))),h('a',{href:'./about.html',target:'_blank',rel:'noopener'},t('landing'))),
    h('p',{className:'build-identity',id:'build-identity'},'3.0.0 beta · '+buildId),
    h('a',{href:'./update.html'},say('التحقق من تحديث اللعبة','Check for a game update')),
  ));
}

function eraseModal() {
  showModal(t('clearData'),h('p',{className:'muted'},t('eraseConfirm')),button(t('delete'),async () => {
    data.sessions = {};
    data.legacySessions = {};
    data.customCards = [];
    data.history = [];
    data.achievements = [];
    data.completedGames = [];
    data.completedSessions = 0;
    session = null;
    runtimePrivate = null;
    preferences().players = {husband:'',wife:''};
    if (roomClient) await endRoom();
    await saveQueue.catch(() => {});
    await erasePrivate().catch(() => {});
    modal.close();
    tab='settings';
    render();
    toast(t('dataDeleted'));
  },{className:'primary'}));
}

function roomModal(game) {
  if (roomSnapshot) { modal.close(); tab='play'; render(); return; }
  const endpoint = h('input',{type:'url',required:true,value:preferences().endpoint,placeholder:'https://rooms.example.com',dir:'ltr',id:'room-endpoint'});
  const role = selectInput([{value:'husband',label:t('husband')},{value:'wife',label:t('wife')}],'husband',{id:'room-role'});
  const name = h('input',{maxLength:40,required:true,value:preferences().players.husband,placeholder:t('husbandName'),id:'room-name'});
  const code = h('input',{maxLength:8,minLength:8,placeholder:'ABCDEFGH',dir:'ltr',autocomplete:'off',id:'room-code',style:'text-transform:uppercase'});
  const consent = h('input',{type:'checkbox',required:true,id:'room-consent'});
  const errorNode = h('p',{className:'notice error',hidden:true,role:'alert'});
  role.addEventListener('change',() => { name.value=preferences().players[role.value] || ''; name.placeholder=t(role.value); });
  let busy = false;
  async function connect(joining) {
    if (busy) return;
    if (!endpoint.reportValidity() || !name.reportValidity() || !consent.reportValidity()) return;
    if (joining && code.value.trim().length !== 8) { code.setCustomValidity(language() === 'ar' ? 'الكود من ثمان خانات.' : 'Enter an eight-character code.'); code.reportValidity(); return; }
    code.setCustomValidity('');
    busy = true;
    errorNode.hidden=true;
    try {
      const client = new RoomClient(endpoint.value.trim());
      preferences().endpoint = endpoint.value.trim();
      preferences().players[role.value] = name.value.trim();
      const response = joining ? await client.join({code:code.value.trim().toUpperCase(),role:role.value,name:name.value.trim(),privateAnswersConsent:true}) : await client.create({gameId:game.id,role:role.value,name:name.value.trim(),settings:sessionSettings(game),privateAnswersConsent:true});
      roomClient = client;
      roomSnapshot = response;
      roomConnection = response.room.joined ? 'connected' : 'waitingPartner';
      await persist();
      modal.close();
      tab='play';
      selectedIndex=games.findIndex(item => item.id === response.state.gameId);
      render();
      client.startPolling({onState:state => {
        const nextConnection=state.room.joined?'connected':'waitingPartner';
        const changed=JSON.stringify(roomSnapshot)!==JSON.stringify(state) || roomConnection!==nextConnection;
        roomSnapshot=state;
        roomConnection=nextConnection;
        if(changed && tab==='play') render();
      },onError:error => {
        roomConnection='reconnect';
        if(tab==='play') render();
        if(error.status===401 || error.status===404){client.disconnect();roomClient=null;roomSnapshot=null;tab='discover';render();toast(t('roomError'));}
      }});
    } catch (error) {
      errorNode.hidden=false;
      errorNode.textContent = error.code === 'PAID_ROOM_UNAVAILABLE' ? (language() === 'ar' ? 'الغرف حاليًا للألعاب المجانية وبداية حكايتنا. تحتاج الألعاب الكاملة ربط تحقق مشتريات Apple على الخادم.' : 'Rooms currently support free games and the first story island. Full-game rooms need Apple server purchase verification.') : t('roomError');
    } finally { busy=false; }
  }
  showModal(t('room'),h('p',{className:'notice'},t('roomUnavailable')),field(t('endpoint'),endpoint),h('div',{className:'two-cols'},field(t('role'),role),field(t('names'),name)),h('label',{className:'checkbox-line'},consent,h('span',{},t('roomConsent'))),button(t('createRoom')+' · '+loc(game.name),() => connect(false),{className:'primary'}),field(t('code'),code),button(t('joinRoom'),() => connect(true),{className:'secondary'}),errorNode);
}

async function endRoom() {
  try { await roomClient?.end(); }
  catch { roomClient?.disconnect(); }
  roomClient=null;
  roomSnapshot=null;
  tab='discover';
  render();
}

function render() {
  applyAppearance();
  renderChrome();
  const views = {discover:discoverView,experiences:experiencesView,achievements:achievementsView,settings:settingsView,play:gameView};
  main.replaceChildren((views[tab] ?? discoverView)());
  const view=activeView();
  const gameId=tab==='play' && view ? view.gameId : selectedGame().id;
  const stage=tab==='play' && view ? view.stage : 1;
  const scene=gameId+'-'+stage;
  try {
    if(scene!==lastScene){world?.setGame(gameId,stage);lastScene=scene;}
    world?.setProgress(view ? view.roundIndex/view.rounds : 0);
  } catch(error) {
    try { world?.dispose(); } catch {}
    world=undefined; canvas.dataset.renderer='unavailable';
    console.warn('Optional graphics unavailable',error);
  }
  document.querySelector('#app').setAttribute('aria-busy','false');
  updateTemporalDisplays();
  applyQueuedUpdate();
}

function updateTemporalDisplays() {
  const now=Date.now();
  document.querySelectorAll('[data-deadline]').forEach(node => { node.textContent=String(Math.max(0,Math.ceil((Number(node.dataset.deadline)-now)/1000))); });
  document.querySelectorAll('[data-reveal-countdown]').forEach(node => { node.textContent=String(Math.max(0,Math.ceil((Number(node.dataset.revealCountdown)-now)/1000))); });
  document.querySelectorAll('[data-session-deadline]').forEach(node => {
    const seconds = Math.max(0,Math.ceil((Number(node.dataset.sessionDeadline)-now)/1000));
    node.textContent = t('remaining')+' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  });
  const revealButton=document.querySelector('#reveal-messages');
  const view=activeView();
  if(revealButton && view?.revealAt) revealButton.disabled=now<view.revealAt;
  if(tab==='play' && view?.status==='active' && view.sessionDeadline && view.sessionDeadline<=now && !expiredSessionNotices.has(view.id)) {
    expiredSessionNotices.add(view.id);
    toast(language() === 'ar' ? 'خلص الوقت اللي اخترتوه. تقدرون تكملون على راحتكم أو تحفظون الجلسة.' : 'Your chosen time is up. Keep enjoying the session or save it for later.');
  }
  if(view?.phase==='timer-running' && view.timer?.deadline<=now && !pending && view.availableActions.includes('timer-expired')) void dispatch({type:'timer-expired'});
}

async function boot() {
  try {
    // Safari may leave an IndexedDB request pending indefinitely in restricted webviews.
    let storageTimer;
    const stored=await Promise.race([loadPrivate(),new Promise((_,reject)=>{storageTimer=setTimeout(()=>reject(new Error('Storage startup timeout')),2500);})]).finally(()=>clearTimeout(storageTimer));
    if(stored?.schemaVersion===2){
      data={...data,...stored,preferences:{...data.preferences,...stored.preferences,players:{...data.preferences.players,...stored.preferences?.players}}};
    }
  } catch { storageAvailable=false; }
  privateStateLoaded = true;
  applyQueuedUpdate();
  try {
    const response=await fetch(typeof __CONTENT_URL__ !== 'undefined' ? __CONTENT_URL__ : './content/library.json');
    if(!response.ok) throw new Error('Content unavailable');
    library=await response.json();
    if(!Array.isArray(library) || !library.length) throw new Error('Incomplete content');
    library=localLibrary(library);
    // Retain old sessions privately until users clear their data; only the two presented games can resume.
    for (const [id,saved] of Object.entries(data.sessions)) {
      let supported=false;
      try { supported=!!gameById(id) && restoreSession(saved).settings.untimed===true;
        if (supported) {
          const refreshed = refreshSessionContent(saved,library,retiredPresentationIDs);
          if (refreshed.status === 'active') data.sessions[id] = serializeSession(refreshed);
          else {
            data.legacySessions ??= {};
            data.legacySessions[id] = saved;
            delete data.sessions[id];
          }
        } } catch {}
      if (!supported) {
        data.legacySessions ??= {};
        data.legacySessions[id] = saved;
        delete data.sessions[id];
      }
    }
    // Graphics are optional: never let a mobile GPU failure block local play.
    render();
    recordEvent('app_opened');
    void persist();
    // Render the controls before importing optional 3D. One failed GPU never blocks play.
    void import('./scenes.mjs').then(({createWorld}) => { world=createWorld(canvas,{gameId:selectedGame().id,stage:activeView()?.stage ?? 1,reducedMotion:reducedMotion(),onSelect:selection => {
      const view=activeView();
      if(tab==='play' && selection.id==='door' && view?.phase==='doors'){
        const door=view.doors[selection.index];
        if(door && view.availableActions.includes('choose-door')) void dispatch({type:'choose-door',door:door.id});
      }
    }}); lastScene=''; render(); }).catch(error => {canvas.dataset.renderer='unavailable';world=undefined;console.warn('Optional graphics unavailable',error);});
    temporalTimer=setInterval(updateTemporalDisplays,500);
    for(const query of [systemMotion,systemDark]) {
      if(typeof query.addEventListener==='function') query.addEventListener('change',render);
      else if(typeof query.addListener==='function') query.addListener(render);
    }
    document.addEventListener('visibilitychange',() => { if(document.hidden){coverPrivate();if(session)void saveSession();} });
  } catch (error) {
    console.error('WIFEE could not start:',error);
    main.replaceChildren(h('section',{className:'page'},h('div',{className:'page-surface'},h('p',{className:'notice error',role:'alert'},t('loadError')),button(language()==='ar'?'تحديث':'Reload',() => location.reload(),{className:'primary'}))));
  }
}

window.addEventListener('pointerdown',() => { void updateAmbience(); },{passive:true});
window.addEventListener('keydown',() => { void updateAmbience(); });
document.addEventListener('visibilitychange',() => { void updateAmbience(); });
window.addEventListener('pagehide',() => { coverPrivate();soundtrack.pause(); roomClient?.stopPolling(); if(session) saveSession(); });
window.addEventListener('popstate',coverPrivate);
function applyQueuedUpdate() {
  if (!queuedUpdate || applyingUpdate || !privateStateLoaded || tab === 'play') return;
  const update = queuedUpdate;
  applyingUpdate = true;
  void (async () => {
    try {if(session)await saveSession();else await persist();} finally {
      if(update.recover) location.replace(new URL('./update.html',document.baseURI));
      else location.reload();
    }
  })();
}
window.addEventListener('between-update',event => {
  event.preventDefault();
  queuedUpdate = {recover:queuedUpdate?.recover || event.detail?.recover === true};
  if(tab === 'play') toast(say('في تحديث جاهز؛ نطبّقه لما ترجعون للقائمة.','An update is ready. It will apply when you return to the menu.'));
  applyQueuedUpdate();
});
window.addEventListener('pageshow',event => { if(event.persisted && roomClient) roomClient.startPolling({onState:state => {roomSnapshot=state;roomConnection=state.room.joined?'connected':'waitingPartner';render();},onError:() => {roomConnection='reconnect';if(tab==='play')render();}}); });
// A cached V2 document can load the new fixed-name compatibility module while
// still lacking the update bootstrap. Enter recovery before starting that mix.
if (document.documentElement.dataset.build) void boot();
else location.replace(new URL('./update.html',document.baseURI));
