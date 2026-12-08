import { HISTORY_KEY, readHistory, remember, selectSession } from './game.mjs';

const copy = {
  ar: {
    brand: 'بيننا', eyebrow: 'لعبة للزوجين', lead: 'خلّوا الدنيا شوي. الليلة لكم.',
    metrics: '١٢ جولة · ٥٠٤ بطاقات', age: 'من متى وإنتوا مع بعض؟', adult: 'كلنا بالغين، وكل بطاقة على راحتنا.',
    choices: ['اختاروا مدة العلاقة', 'أقل من سنة', 'من سنة إلى ٣ سنوات', 'من ٤ إلى ٧ سنوات', 'من ٨ إلى ١٥ سنة', 'أكثر من ١٥ سنة'],
    start: 'يلا نبدأ', sound: 'الصوت', secret: 'بطاقتكم مخفية. اضغطوا على صاحب الدور عشان تنفتح.',
    pass: 'نتخطّاها', done: 'خلصنا', exit: 'نخلّص اللعب', keep: 'نكمّل اللعب',
    exitBody: 'ودّكم تخلّصون الجلسة؟', finished: 'ليلة تبقى بينكم', again: 'نلعب مرة ثانية', home: 'نرجع للبداية',
    privacy: 'الخصوصية', policy: 'سياسة الخصوصية', clear: 'امسحوا سجل البطاقات', close: 'سكّر',
    privacyBody: 'اللعبة ما تحتاج حساب، وما فيها إعلانات. إعداداتكم وسجل البطاقات تبقى بهالجهاز، وإجاباتكم ما نسجّلها.',
    cleared: 'انمسح سجل البطاقات.', clearFailed: 'ما قدرنا نمسح السجل من المتصفح.',
    offline: 'جاهزة تلعبون بدون نت', error: 'ما قدرنا نفتح البطاقات. جرّبوا تحدّثون الصفحة.',
    loading: 'نحمّل البطاقات…', question: 'سؤال', action: 'تحدّي', surprise: 'مفاجأة',
    together: 'دوركم سوا', player: ['دور الزوج', 'دور الزوجة'],
    phases: ['سوالف وضحك', 'اهتمام وغزل', 'قرب على راحتكم'], timer: 'مؤقت ٣٠ ثانية',
    endTimer: 'انتهى الوقت', retryTimer: 'شغّلوا المؤقت مرة ثانية',
    summary: (done, skipped) => `خلّصتوا ${done} من ١٢ بطاقة · تخطّيتوا ${skipped}`,
  },
  en: {
    brand: 'Between Us', eyebrow: 'A game for couples', lead: 'Let the world wait. Tonight is yours.',
    metrics: '12 rounds · 504 cards', age: 'How long have you been together?', adult: 'We are both adults. Every card is optional.',
    choices: ['Choose relationship length', 'Under 1 year', '1 to 3 years', '4 to 7 years', '8 to 15 years', 'Over 15 years'],
    start: 'Start playing', sound: 'Sound', secret: 'Your card is hidden. Tap the turn button to open it.',
    pass: 'Skip', done: 'Card complete', exit: 'End session', keep: 'Keep playing',
    exitBody: 'This will end the current session.', finished: 'A night between us', again: 'Play again', home: 'Back to start',
    privacy: 'Privacy', policy: 'Privacy policy', clear: 'Clear card history', close: 'Close',
    privacyBody: 'No accounts or ads. Game preferences and card IDs stay on this device. The game does not record your answers.',
    cleared: 'Card history cleared.', clearFailed: 'The browser could not clear the history.',
    offline: 'Ready to play offline', error: 'Could not open the cards. Reload the page to try again.',
    loading: 'Loading cards…', question: 'Question', action: 'Challenge', surprise: 'Surprise',
    together: 'Together', player: ['Husband’s turn', 'Wife’s turn'],
    phases: ['Talk and laughter', 'Care and flirting', 'Closeness by choice'], timer: '30-second timer',
    endTimer: 'Time is up', retryTimer: 'Restart timer',
    summary: (done, skipped) => `${done} of 12 cards completed · ${skipped} skipped`,
  },
};

const $ = id => document.getElementById(id);
const storage = {
  getItem: key => window.localStorage.getItem(key),
};
function preference(key, value) {
  try {
    if (value === undefined) return storage.getItem(key);
    window.localStorage.setItem(key, value);
  } catch {
    return null;
  }
}
let lang = (preference('baynana-language') ?? navigator.language).startsWith('ar') ? 'ar' : 'en';
let sound = preference('baynana-sound') === 'true';
let history = readHistory(storage);
let deck;
let session = [];
let position = 0;
let completed = 0;
let revealed = false;
let screen = 'home';
let clock = null;
let deadline = 0;
let timerEnded = false;
let readyOffline = false;
let loadState = 'loading';
let audio;

function tone(chord = [440, 554, 659]) {
  if (!sound) return;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    audio ??= new Context();
    audio.resume().catch(() => {});
    for (const [index, frequency] of chord.entries()) {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime + index * .065;
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.0001, start);
      gain.gain.exponentialRampToValueAtTime(.085, start + .035);
      gain.gain.exponentialRampToValueAtTime(.0001, start + .3);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + .31);
    }
  } catch {
    // Sound is optional when the browser does not expose an audio context.
  }
}

function updateTimer() {
  const strings = copy[lang];
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  if (clock && seconds === 0) {
    clearInterval(clock);
    clock = null;
    timerEnded = true;
    $('timer-message').textContent = strings.endTimer;
    tone([659, 523]);
  }
  $('timer').textContent = clock ? number(seconds) : timerEnded ? strings.retryTimer : strings.timer;
  $('timer').setAttribute('aria-label', clock ? strings.timer : $('timer').textContent);
  $('timer').disabled = Boolean(clock);
}

function resetTimer() {
  clearInterval(clock);
  clock = null;
  timerEnded = false;
  $('timer-message').textContent = '';
}

function number(value) {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-SA-u-nu-arab' : 'en').format(value);
}

function show(target) {
  screen = target;
  for (const id of ['home', 'play', 'result']) $(id).hidden = id !== target;
  window.scrollTo(0, 0);
}

function rememberCurrent() {
  history = remember(history, session[position].card);
  preference(HISTORY_KEY, JSON.stringify(history));
}

function renderRound({ animate = false } = {}) {
  const round = session[position];
  const strings = copy[lang];
  $('phase').textContent = strings.phases[round.phase - 1];
  $('round-title').textContent = round.title[lang];
  $('count').textContent = `${number(position + 1)} / ${number(session.length)}`;
  $('progress').value = position + 1;
  $('progress').setAttribute('aria-label', $('count').textContent);
  $('kind').textContent = strings[round.kind];
  const questionsBefore = session.slice(0, position).filter(item => item.kind === 'question').length;
  $('turn').textContent = round.kind === 'question' ? strings.player[questionsBefore % 2] : strings.together;
  $('reveal').textContent = $('turn').textContent;
  $('card').dataset.phase = round.phase;
  $('topic').textContent = revealed ? round.card.topic[lang] : '';
  $('instruction').textContent = revealed ? round.card.instruction[lang] : '';
  $('prompt').hidden = !revealed;
  $('envelope').hidden = revealed;
  $('done').disabled = !revealed;
  $('timer').hidden = !revealed || round.kind === 'question';
  updateTimer();
  if (animate) {
    $('card').classList.remove('flash');
    requestAnimationFrame(() => $('card').classList.add('flash'));
    $('reveal').focus({ preventScroll: true });
  }
}

function nextCard() {
  resetTimer();
  revealed = false;
  renderRound({ animate: true });
}

function start() {
  if (!deck || !$('setup').reportValidity()) return;
  session = selectSession(deck, Number($('age').value), history);
  position = 0;
  completed = 0;
  tone();
  show('play');
  nextCard();
}

function advance(done) {
  if (screen !== 'play' || (done && !revealed)) return;
  if (done) completed++;
  position++;
  if (position < session.length) {
    if (done) tone([494, 622]);
    nextCard();
  } else {
    resetTimer();
    tone([392, 494, 587, 784]);
    show('result');
    localize();
    $('result-title').focus({ preventScroll: true });
  }
}

function localize() {
  const strings = copy[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = strings.brand;
  $('language').textContent = lang === 'ar' ? 'English' : 'العربية';
  $('language').lang = lang === 'ar' ? 'en' : 'ar';
  $('sound').setAttribute('aria-label', strings.sound);
  $('sound').setAttribute('aria-pressed', String(sound));
  document.querySelectorAll('[data-copy]').forEach(node => {
    node.textContent = strings[node.dataset.copy];
  });
  const age = $('age').value;
  $('age').replaceChildren(...strings.choices.map((label, index) => new Option(label, index || '')));
  $('age').value = age;
  $('loading').textContent = loadState ? strings[loadState] : '';
  $('offline').textContent = readyOffline ? strings.offline : '';
  $('cleared').textContent = '';
  if (screen === 'play') renderRound();
  if (screen === 'result') $('summary').textContent = strings.summary(number(completed), number(12 - completed));
}

$('setup').addEventListener('submit', event => {
  event.preventDefault();
  start();
});
$('again').onclick = start;
$('home-button').onclick = () => show('home');
$('language').onclick = () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  preference('baynana-language', lang);
  localize();
};
$('sound').onclick = () => {
  sound = !sound;
  preference('baynana-sound', String(sound));
  localize();
  tone([494, 659]);
};
$('reveal').onclick = () => {
  if (revealed) return;
  revealed = true;
  rememberCurrent();
  tone([392, 523, 784]);
  renderRound();
  $('topic').setAttribute('tabindex', '-1');
  $('topic').focus({ preventScroll: true });
};
$('timer').onclick = () => {
  if (clock) return;
  deadline = Date.now() + 30000;
  timerEnded = false;
  $('timer-message').textContent = '';
  clock = setInterval(updateTimer, 250);
  updateTimer();
};
$('pass').onclick = () => advance(false);
$('done').onclick = () => advance(true);
$('exit').onclick = () => $('exit-dialog').showModal();
$('end').onclick = () => {
  $('exit-dialog').close();
  resetTimer();
  show('home');
};
$('privacy').onclick = () => {
  $('cleared').textContent = '';
  $('privacy-dialog').showModal();
};
$('clear').onclick = () => {
  history = [];
  try {
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem('baynana-seen-v11');
    $('cleared').textContent = copy[lang].cleared;
  } catch {
    $('cleared').textContent = copy[lang].clearFailed;
  }
};
localize();

fetch('./cards.json')
  .then(response => {
    if (!response.ok) throw new Error('Unavailable deck');
    return response.json();
  })
  .then(data => {
    if (data.length !== 12) throw new Error('Incomplete deck');
    deck = data;
    loadState = '';
    $('start').disabled = false;
    localize();
  })
  .catch(() => {
    loadState = 'error';
    localize();
  });

if ('serviceWorker' in navigator) {
  const markOfflineReady = () => {
    if (!navigator.serviceWorker.controller) return;
    readyOffline = true;
    $('offline').textContent = copy[lang].offline;
  };
  navigator.serviceWorker.addEventListener('controllerchange', markOfflineReady);
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(markOfflineReady)
    .catch(() => {});
}
