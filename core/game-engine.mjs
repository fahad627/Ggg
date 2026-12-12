import {
  GAME_IDS, ROLES, EngineError, requireCondition, requireRole, requirePhase, eventTime,
} from './shared.mjs';
import { story } from './games/story.mjs';
import { mind } from './games/mind.mjs';
import { lines } from './games/lines.mjs';
import { moments } from './games/moments.mjs';
import { unspoken } from './games/unspoken.mjs';
import { sync } from './games/sync.mjs';
import { timed } from './games/timed.mjs';
import { curtain, DOOR_IDS } from './games/curtain.mjs';
import { messages } from './games/messages.mjs';
import { afterhours } from './games/afterhours.mjs';
import { PATHS, adaptationScore, recordOutcome, prioritizeRemaining, keepsake } from './adaptive.mjs';

export { EngineError, GAME_IDS } from './shared.mjs';

const engines = { story, mind, lines, moments, unspoken, sync, timed, curtain, messages, afterhours };
const MAX_CONTENT = 5000;
const ACTIVE_PHASES = ['hidden', 'answer', 'guess', 'second-answer', 'ordering', 'consent', 'timer-ready', 'timer-running', 'timer-done', 'result', 'doors', 'reveal-wait', 'path-choice', 'followup'];

function integer(value, fallback, minimum, maximum) {
  const number = value ?? fallback;
  requireCondition(Number.isInteger(number) && number >= minimum && number <= maximum,
    'INVALID_SETTINGS', `Choose a number between ${minimum} and ${maximum}.`);
  return number;
}

function tagList(value) {
  requireCondition(value === undefined || (Array.isArray(value) && value.length <= 50 && value.every(tag => typeof tag === 'string' && tag.length <= 60)),
    'INVALID_SETTINGS', 'Choose valid topic preferences.');
  return [...new Set(value ?? [])];
}

function normalizedSettings(settings = {}) {
  requireCondition(settings && typeof settings === 'object' && !Array.isArray(settings), 'INVALID_SETTINGS', 'Game settings are invalid.');
  const players = settings.players ?? {};
  for (const role of ROLES) {
    requireCondition(players[role] === undefined || (typeof players[role] === 'string' && players[role].trim().length > 0 && players[role].length <= 40),
      'INVALID_SETTINGS', 'Player names must be 1–40 characters.');
  }
  const durationMinutes = settings.untimed === true ? 0 : (settings.durationMinutes ?? 15);
  requireCondition([0, 5, 15, 30, 60].includes(durationMinutes), 'INVALID_SETTINGS', 'Choose a supported session duration.');
  const level = Math.min(integer(settings.level, 5, 1, 5), integer(settings.partnerLevels?.husband, 5, 1, 5), integer(settings.partnerLevels?.wife, 5, 1, 5));
  const mood = settings.mood ?? 'surprise';
  requireCondition(['playful', 'calm', 'surprise'].includes(mood), 'INVALID_SETTINGS', 'Choose a session mood.');
  const preferredKinds = tagList(settings.preferredKinds);
  requireCondition(preferredKinds.every(kind => ['question', 'action', 'choice', 'prompt', 'memory', 'message'].includes(kind)), 'INVALID_SETTINGS', 'Choose a content kind.');
  return {
    players: { husband: players.husband?.trim() ?? 'الزوج', wife: players.wife?.trim() ?? 'الزوجة' },
    relationshipAge: integer(settings.relationshipAge, 1, 1, 5),
    rounds: integer(settings.rounds, durationMinutes === 0 ? 15 : Math.max(5, Math.round(durationMinutes / 2)), 1, 60),
    durationMinutes,
    untimed: settings.untimed === true,
    level,
    maxStage: Math.min(level, integer(settings.maxStage, 5, 1, 5)),
    partnerLevels: { husband: integer(settings.partnerLevels?.husband, level, 1, 5), wife: integer(settings.partnerLevels?.wife, level, 1, 5) },
    mood, preferredKinds,
    journeyEnabled: settings.journeyEnabled === true,
    excludedTags: tagList(settings.excludedTags),
    preferredTags: tagList(settings.preferredTags),
    sound: settings.sound === true,
    haptics: settings.haptics !== false,
  };
}

function validateCard(card) {
  requireCondition(card && typeof card === 'object' && typeof card.id === 'string' && card.id.length > 0 && card.id.length <= 100,
    'INVALID_CONTENT', 'A card has an invalid identifier.');
  requireCondition(GAME_IDS.includes(card.game) && Number.isInteger(card.stage) && card.stage >= 1 && card.stage <= 5 &&
    Number.isInteger(card.age) && card.age >= 0 && card.age <= 5 &&
    ['question', 'action', 'choice', 'prompt', 'memory', 'message'].includes(card.kind) &&
    ['either', 'husband', 'wife', 'together'].includes(card.role),
  'INVALID_CONTENT', 'A card has invalid game, stage, age, kind, or role metadata.');
  requireCondition(['ar', 'en'].every(language => typeof card.title?.[language] === 'string' && card.title[language].length > 0 &&
    card.title[language].length <= 200 && typeof card.text?.[language] === 'string' && card.text[language].length > 0 && card.text[language].length <= 4000),
  'INVALID_CONTENT', 'Each card needs complete bilingual titles and prompts.');
  requireCondition(Array.isArray(card.tags) && card.tags.length <= 20 && card.tags.every(tag => typeof tag === 'string' && tag.length <= 60),
    'INVALID_CONTENT', 'Card topics are invalid.');
  if (card.duration !== undefined) {
    requireCondition(Number.isInteger(card.duration) && card.duration >= 5 && card.duration <= 180, 'INVALID_CONTENT', 'Timer duration must be 5–180 seconds.');
  }
  if (card.game === 'mind' || card.game === 'sync' || card.kind === 'choice') {
    requireCondition(Array.isArray(card.options) && card.options.length >= 2 && card.options.length <= 8,
      'INVALID_CONTENT', 'Choice games need 2–8 answer options.');
    requireCondition(new Set(card.options.map(option => option.id)).size === card.options.length && card.options.every(option =>
      typeof option.id === 'string' && option.id.length > 0 && option.id.length <= 80 &&
      ['ar', 'en'].every(language => typeof option.label?.[language] === 'string' && option.label[language].length > 0 && option.label[language].length <= 300)),
    'INVALID_CONTENT', 'Choice options need distinct IDs and complete translations.');
  }
}

function cardRank(card, settings, ordering, randomRank) {
  const seen = ordering.has(card.id) ? 1 : 0;
  const tailored = card.age === settings.relationshipAge ? 0 : 1;
  const preferred = card.tags.some(tag => settings.preferredTags.includes(tag)) ? 0 : 1;
  const opener = settings.journeyEnabled && card.intro === true ? 0 : 1;
  return [seen, seen ? ordering.get(card.id) : -1, opener, tailored, preferred, -adaptationScore(card, settings), randomRank];
}

function compareRanks(first, second) {
  for (let index = 0; index < first.length; index++) {
    if (first[index] !== second[index]) return first[index] - second[index];
  }
  return 0;
}

function rankCards(library, settings, history, random) {
  const ordering = new Map(history.map((id, index) => [id, index]));
  return library.map(card => {
    const rank = random();
    requireCondition(Number.isFinite(rank) && rank >= 0 && rank < 1, 'INVALID_RANDOM', 'Random source must return a number from 0 up to 1.');
    return { card, rank: cardRank(card, settings, ordering, rank) };
  }).sort((first, second) => compareRanks(first.rank, second.rank)).map(entry => entry.card);
}

function roleEligible(card, role) {
  return card.role === 'either' || card.role === 'together' || card.role === role;
}

function plannedDeck(pool, gameId, count, maxStage = 5, untimed = false) {
  const result = [];
  const remaining = [...pool];
  if (untimed && ['story', 'afterhours'].includes(gameId)) {
    const stages = [...new Set(pool.map(card => card.stage))].sort((a,b) => a-b);
    const quotas = stages.map(() => 0);
    let budget = count;
    while (budget > 0) for (const [index, stage] of stages.entries()) {
      if (budget && quotas[index] < pool.filter(card => card.stage === stage).length) { quotas[index]++; budget--; }
    }
    for (const [index, stage] of stages.entries()) for (let round = 0; round < quotas[index]; round++) {
      const role = result.length % 2 === 0 ? 'husband' : 'wife';
      const candidates = remaining.filter(card => card.stage === stage && roleEligible(card, role));
      // Preserve the open conversation first, with guessing and challenges in the same experience.
      const desired = result.length === 0 ? 'question' : result.length % 3 === 1 ? 'choice' : 'action';
      const card = candidates.find(card => card.kind === desired) ?? candidates[0];
      if (!card) return result;
      result.push(card);
      remaining.splice(remaining.indexOf(card), 1);
    }
    return result;
  }
  const minimumStage = gameId === 'afterhours' ? 3 : 1;
  const stageCount = gameId === 'afterhours' ? maxStage - 2 : maxStage;
  const progressive = gameId === 'story' || gameId === 'afterhours';
  for (let round = 0; round < count; round++) {
    const role = round % 2 === 0 ? 'husband' : 'wife';
    const stage = progressive ? minimumStage + Math.floor(round * stageCount / count) : null;
    const candidates = remaining.filter(card => roleEligible(card, role) && (stage === null || card.stage === stage));
    if (!candidates.length) break;
    const card = candidates[0];
    result.push(card);
    remaining.splice(remaining.indexOf(card), 1);
  }
  return result;
}

function clearPrivateRound(state) {
  state.followup = null;
  state.answers = {};
  state.result = null;
  state.guess = null;
  state.timer = null;
  state.consents = {};
  state.revealAt = null;
  state.revealProposals = {};
  state.revealedRoles = [];
  state.handoffPhase = null;
}

function canAllocateRoles(pool, startRound, count) {
  let husbands = 0;
  for (let index = 0; index < count; index++) {
    if ((startRound + index) % 2 === 0) husbands += 1;
  }
  const wives = count - husbands;
  return pool.length >= count &&
    pool.filter(card => roleEligible(card, 'husband')).length >= husbands &&
    pool.filter(card => roleEligible(card, 'wife')).length >= wives;
}

function doorOptions(state) {
  const used = new Set(state.shownIds);
  const unseen = state.pool.filter(card => !used.has(card.id));
  const available = unseen.filter(card => roleEligible(card, state.role) &&
    canAllocateRoles(unseen.filter(candidate => candidate.id !== card.id), state.roundIndex + 1, state.rounds - state.roundIndex - 1));
  const routeScore = card => adaptationScore(card, state.settings, state.signals, state.journey?.path) +
    (state.journey?.path === 'play' && card.kind === 'action' ? 4 : 0);
  available.sort((first, second) => Math.abs(first.stage - state.routeStage) - Math.abs(second.stage - state.routeStage) || routeScore(second) - routeScore(first));
  const options = [];
  for (const [index, id] of DOOR_IDS.entries()) {
    const wanted = index === 0 ? 'action' : 'question';
    const card = available.find(item => item.kind === wanted) ?? available[0];
    if (!card) break;
    available.splice(available.indexOf(card), 1);
    options.push({ id, card, path: PATHS[index] });
  }
  if (state.settings.journeyEnabled && state.score.completed >= 2 && state.roundIndex % 3 === 2 && available.length) {
    options[options.length - 1] = { id: 'starlight', card: available[0], path: 'wonder', rare: true };
  }
  return options;
}

function loadRound(state) {
  clearPrivateRound(state);
  state.revealed = false;
  state.role = state.roundIndex % 2 === 0 ? 'husband' : 'wife';
  state.activeRole = state.role;
  if (state.gameId === 'curtain') {
    state.current = null;
    state.phase = 'doors';
    state.doors = doorOptions(state);
    requireCondition(state.doors.length > 0, 'NO_CONTENT', 'No unseen doors remain.');
    state.stage = state.routeStage;
  } else {
    if (state.settings.journeyEnabled) prioritizeRemaining(state);
    if (state.gameId === 'sync' && state.adaptiveTags.length) {
      const nextIndex = state.deck.findIndex((card, index) => index >= state.roundIndex &&
        roleEligible(card, state.role) && (state.adaptiveMode === 'different'
          ? !card.tags.some(tag => state.adaptiveTags.includes(tag))
          : card.tags.some(tag => state.adaptiveTags.includes(tag))));
      if (nextIndex > state.roundIndex) {
        const selected = state.deck[nextIndex];
        const nextRole = nextIndex % 2 === 0 ? 'husband' : 'wife';
        if (roleEligible(state.deck[state.roundIndex], nextRole)) {
          state.deck[nextIndex] = state.deck[state.roundIndex];
          state.deck[state.roundIndex] = selected;
        }
      }
    }
    state.current = structuredClone(state.deck[state.roundIndex]);
    state.phase = 'hidden';
    state.stage = state.current.stage;
    state.doors = [];
  }
  state.stageProgress.unlocked = Math.max(state.stageProgress.unlocked, state.stage);
}

function rememberShown(state) {
  if (!state.current) return;
  state.history = [...state.history.filter(id => id !== state.current.id), state.current.id].slice(-MAX_CONTENT);
  if (!state.shownIds.includes(state.current.id)) state.shownIds.push(state.current.id);
}

function achievements(state) {
  const earned = new Set(state.achievements);
  if (state.score.completed >= 10) earned.add('ten-moments');
  if (state.score.matches >= 3 && ['mind', 'sync'].includes(state.gameId)) earned.add('same-wave');
  if (state.status === 'complete' && state.score.completed > 0) {
    earned.add('different-night');
    if (state.gameId === 'story') { earned.add('first-story'); earned.add('new-story'); }
    if (['mind', 'lines', 'moments'].includes(state.gameId)) earned.add('discover-us');
  }
  state.achievements = [...earned];
}

function completeRound(state, done) {
  if (state.settings.journeyEnabled) recordOutcome(state.signals, state.current, done);
  if (done) state.score.completed += 1;
  state.outcomes.push({ cardId: state.current?.id ?? null, stage: state.stage, done, round: state.roundIndex + 1 });
  const stage = state.stage;
  state.roundIndex += 1;
  const stageFinished = state.roundIndex === state.rounds || state.gameId === 'curtain' || state.deck[state.roundIndex]?.stage !== stage;
  if (done && stageFinished && !state.stageProgress.completed.includes(stage)) state.stageProgress.completed.push(stage);
  if (state.roundIndex === state.rounds) {
    state.status = 'complete';
    state.phase = 'complete';
    state.revealed = false;
    state.current = null;
    state.doors = [];
    clearPrivateRound(state);
    state.deck = [];
    state.pool = [];
  } else {
    loadRound(state);
    if (state.settings.journeyEnabled && state.gameId === 'story' && state.stage !== stage) state.phase = 'path-choice';
  }
  achievements(state);
}

export function createSession(gameId, settings, library, history = [], random = Math.random) {
  requireCondition(GAME_IDS.includes(gameId), 'UNKNOWN_GAME', 'Choose an available game.');
  requireCondition(Array.isArray(library) && library.length > 0 && library.length <= MAX_CONTENT,
    'INVALID_CONTENT', 'A content library of 1–5000 cards is required.');
  requireCondition(Array.isArray(history) && history.length <= MAX_CONTENT && history.every(id => typeof id === 'string'),
    'INVALID_HISTORY', 'Card history is invalid.');
  const normalized = normalizedSettings(settings);
  requireCondition(library.every(card => card && typeof card === 'object' && !Array.isArray(card)), 'INVALID_CONTENT', 'The content library contains an invalid entry.');
  const gameCards = library.filter(card => card.game === gameId);
  for (const card of gameCards) validateCard(card);
  requireCondition(new Set(gameCards.map(card => card.id)).size === gameCards.length, 'INVALID_CONTENT', 'Card identifiers must be unique.');
  const eligible = gameCards.filter(card => (card.age === 0 || card.age === normalized.relationshipAge) &&
    !card.tags.some(tag => normalized.excludedTags.includes(tag)) &&
    card.stage <= normalized.maxStage &&
    (gameId === 'story' || card.stage <= normalized.level) &&
    (normalized.untimed || gameId !== 'afterhours' || card.stage >= 3));
  requireCondition(eligible.length > 0, 'NO_CONTENT', 'No cards match these preferences. Choose more topics or another level.');
  const pool = rankCards(eligible, normalized, history, random);
  const progressive = gameId === 'story' || gameId === 'afterhours';
  const minimum = normalized.untimed && progressive ? new Set(eligible.map(card => card.stage)).size : gameId === 'story' ? normalized.maxStage : gameId === 'afterhours' ? normalized.maxStage - 2 : 1;
  const requested = normalized.untimed ? eligible.length : Math.max(minimum, normalized.rounds);
  let count = Math.min(requested, eligible.length);
  let deck = plannedDeck(pool, gameId, count, normalized.maxStage, normalized.untimed);
  while (progressive && deck.length < count && count > minimum) {
    count -= 1;
    deck = plannedDeck(pool, gameId, count, normalized.maxStage, normalized.untimed);
  }
  requireCondition(deck.length >= minimum && (!progressive || deck.length === count), 'NO_CONTENT',
    progressive ? 'Not enough matching cards to complete every stage.' : 'Not enough cards for these players.');
  const now = Date.now();
  const state = {
    schemaVersion: 2,
    id: `between-${now.toString(36)}-${Math.floor(Math.random() * 2 ** 32).toString(36)}`,
    gameId,
    settings: normalized,
    status: 'active',
    phase: 'hidden',
    role: 'husband',
    activeRole: 'husband',
    roundIndex: 0,
    rounds: deck.length,
    stage: 1,
    stageProgress: { unlocked: 1, completed: [] },
    current: null,
    revealed: false,
    deck,
    pool,
    doors: [],
    route: [],
    routeStage: 1,
    adaptiveTags: [],
    adaptiveMode: 'related',
    signals: { skippedTags: {} },
    journey: { path: 'wonder', paths: [] },
    streak: 0,
    bestStreak: 0,
    points: 0,
    bonusAccepted: false,
    followup: null,
    answers: {},
    result: null,
    guess: null,
    consents: {},
    timer: null,
    revealAt: null,
    revealProposals: {},
    handoffPhase: null,
    revealedRoles: [],
    score: { matches: 0, attempts: 0, completed: 0 },
    outcomes: [],
    history: [...history],
    shownIds: [],
    achievements: [],
    startedAt: now,
    sessionDeadline: normalized.durationMinutes ? now + normalized.durationMinutes * 60000 : null,
    version: 0,
  };
  loadRound(state);
  return state;
}

export function transition(previous, event) {
  requireCondition(previous?.schemaVersion === 2 && GAME_IDS.includes(previous.gameId), 'INVALID_SESSION', 'This session cannot be opened.');
  requireCondition(event && typeof event.type === 'string', 'INVALID_EVENT', 'Choose a game action.');
  requireCondition(event.role === undefined || ROLES.includes(event.role), 'INVALID_ROLE', 'Choose husband or wife.');
  requireCondition(event.expectedVersion === undefined || event.expectedVersion === previous.version, 'STALE_EVENT', 'The session has changed. Refresh and try again.');
  requireCondition(previous.status === 'active', 'SESSION_FINISHED', 'This session has ended.');
  const state = structuredClone(previous);
  const engine = engines[state.gameId];
  if (event.type === 'choose-path') {
    requirePhase(state, ['path-choice']);
    requireRole(state, event);
    requireCondition(PATHS.includes(event.path), 'INVALID_EVENT', 'Choose an available path.');
    state.journey.path = event.path;
    state.journey.paths.push({ stage: state.stage, path: event.path });
    prioritizeRemaining(state);
    state.current = structuredClone(state.deck[state.roundIndex]);
    state.phase = 'hidden';
  } else if (event.type === 'choose-followup') {
    requirePhase(state, ['result']);
    requireRole(state, event, state.role);
    requireCondition(state.gameId === 'lines' && ['listen', 'plan', 'play'].includes(event.path), 'INVALID_EVENT', 'Choose a conversation path.');
    state.followup = event.path;
    state.phase = 'followup';
  } else if (event.type === 'bonus') {
    requirePhase(state, ['result']);
    requireRole(state, event, state.role);
    requireCondition(state.gameId === 'mind' && state.bestStreak >= 3 && !state.bonusAccepted && state.rounds < 60, 'INVALID_EVENT', 'Bonus round is unavailable.');
    const role = state.rounds % 2 === 0 ? 'husband' : 'wife';
    const card = state.pool.find(item => !state.deck.some(selected => selected.id === item.id) && roleEligible(item, role));
    requireCondition(card, 'NO_CONTENT', 'No unused bonus round remains.');
    state.deck.push(card); state.rounds++; state.bonusAccepted = true;
  } else if (event.type === 'end') {
    state.status = 'ended';
    state.phase = 'ended';
    state.current = null;
    state.deck = [];
    state.pool = [];
    state.doors = [];
    state.revealed = false;
    clearPrivateRound(state);
  } else if (event.type === 'delete-messages') {
    requireCondition(state.gameId === 'messages', 'INVALID_EVENT', 'This action belongs to the message game.');
    clearPrivateRound(state);
    state.revealed = false;
    state.phase = 'hidden';
    state.activeRole = state.role;
  } else if (event.type === 'skip') {
    completeRound(state, false);
  } else if (event.type === 'reveal') {
    requirePhase(state, ['hidden']);
    requireRole(state, event, state.activeRole);
    state.revealed = true;
    if (!state.revealedRoles.includes(state.activeRole)) state.revealedRoles.push(state.activeRole);
    if (state.handoffPhase) {
      state.phase = state.handoffPhase;
      state.handoffPhase = null;
    } else {
      rememberShown(state);
      engine.reveal(state);
    }
  } else if (event.type === 'done' || event.type === 'next') {
    requireCondition(state.revealed && engine.canComplete(state), 'INCOMPLETE_ROUND', 'Finish or skip the current interaction first.');
    requireRole(state, event, state.role);
    completeRound(state, true);
  } else {
    const attempts = state.score.attempts;
    requireCondition(engine.handle(state, event), 'INVALID_EVENT', 'This action does not belong to the current game.');
    if (state.score.attempts > attempts && (state.settings.untimed ? state.gameId === 'mind' : ['mind', 'sync', 'story'].includes(state.gameId))) {
      state.streak = state.result?.match ? (state.streak ?? 0) + 1 : 0;
      state.bestStreak = Math.max(state.bestStreak ?? 0, state.streak);
      state.points = (state.points ?? 0) + (state.result?.match ? 10 + Math.min(state.streak - 1, 3) * 5 : 0);
    }
    if (event.type === 'choose-door') {
      state.revealedRoles.push(state.role);
      rememberShown(state);
    }
  }
  state.version = previous.version + 1;
  return state;
}

function availableActions(state, viewerRole) {
  if (state.status !== 'active') return [];
  const actions = ['skip', 'end'];
  const actor = viewerRole ?? state.activeRole;
  const ownsRound = actor === state.role;
  const active = actor === state.activeRole;
  if (state.phase === 'hidden' && active) actions.push('reveal');
  if (state.phase === 'doors' && ownsRound) actions.push('choose-door');
  if (state.phase === 'path-choice' && active) actions.push('choose-path');
  if (['answer', 'second-answer'].includes(state.phase) && active) {
    if (['mind', 'sync', 'lines', 'moments', 'messages'].includes(state.gameId) || state.current?.kind === 'choice') actions.push('answer');
    else actions.push('answer', 'done');
  }
  if (state.phase === 'guess' && active) actions.push('guess');
  if (state.phase === 'ordering' && ownsRound) actions.push('order');
  if (state.phase === 'consent' && !state.consents[actor]) actions.push('consent');
  if (state.phase === 'timer-ready' && ownsRound) {
    actions.push('start-timer');
    if (!['unspoken', 'timed'].includes(state.gameId)) actions.push('done');
  }
  if (state.phase === 'timer-running') {
    actions.push('timer-expired');
    if (state.gameId === 'unspoken') actions.push(ownsRound ? 'judge' : 'guess');
  }
  if (state.phase === 'timer-done' && ownsRound) actions.push(state.gameId === 'unspoken' ? 'judge' : 'done');
  if (['result', 'followup'].includes(state.phase) && ownsRound) actions.push('next');
  if (state.phase === 'result' && ownsRound && state.gameId === 'lines') actions.push('choose-followup');
  if (state.phase === 'result' && ownsRound && state.gameId === 'mind' && state.bestStreak >= 3 && !state.bonusAccepted && state.rounds < 60 && state.pool.some(card => !state.deck.some(item => item.id === card.id) && roleEligible(card, state.rounds % 2 === 0 ? 'husband' : 'wife'))) actions.push('bonus');
  if (state.phase === 'reveal-wait') actions.push('set-reveal-time', 'reveal-messages');
  if (state.gameId === 'messages') actions.push('delete-messages');
  return actions;
}

export function publicView(state, viewerRole) {
  requireCondition(viewerRole === undefined || ROLES.includes(viewerRole), 'INVALID_ROLE', 'Choose husband or wife.');
  const answersVisible = state.phase === 'result';
  const openedByViewer = viewerRole === undefined || state.revealedRoles.includes(viewerRole) || answersVisible;
  const promptVisible = state.revealed && openedByViewer &&
    (state.gameId !== 'unspoken' || viewerRole === undefined || viewerRole === state.role || answersVisible);
  const answers = answersVisible ? state.answers : viewerRole && state.answers[viewerRole] !== undefined ? { [viewerRole]: state.answers[viewerRole] } : {};
  const result = state.phase === 'result' ? state.result : null;
  const output = {
    schemaVersion: state.schemaVersion,
    id: state.id,
    gameId: state.gameId,
    settings: state.settings,
    status: state.status,
    phase: state.phase,
    handoffPhase: state.handoffPhase,
    role: state.role,
    activeRole: state.activeRole,
    roundIndex: state.roundIndex,
    rounds: state.rounds,
    stage: state.stage,
    stageProgress: state.stageProgress,
    current: promptVisible ? state.current : null,
    revealed: promptVisible,
    answers,
    answered: { husband: state.answers.husband !== undefined, wife: state.answers.wife !== undefined },
    memories: state.phase === 'ordering' ? ROLES.map(role => ({ role, label: state.answers[role].label })) : [],
    result,
    score: state.score,
    streak: state.streak ?? 0, points: state.points ?? 0,
    journey: state.journey ?? { path: 'wonder', paths: [] },
    followup: state.followup,
    keepsake: state.status === 'complete' ? keepsake(state) : null,
    timer: state.timer,
    consents: state.consents,
    revealAt: state.revealAt,
    revealProposals: state.revealProposals,
    doors: state.doors.map(door => ({ id: door.id, stage: door.card.stage, kind: door.card.kind, path: door.path, rare: door.rare === true })),
    route: state.route,
    history: state.history,
    achievements: state.achievements,
    outcomes: state.outcomes,
    startedAt: state.startedAt,
    sessionDeadline: state.sessionDeadline,
    version: state.version,
    availableActions: availableActions(state, viewerRole),
  };
  return structuredClone(output);
}

export function serializeSession(state) {
  return JSON.stringify(state);
}

export function restoreSession(serialized) {
  requireCondition(typeof serialized === 'string' && serialized.length <= 2500000, 'INVALID_SESSION', 'The saved session is invalid or too large.');
  let state;
  try { state = JSON.parse(serialized); }
  catch { throw new EngineError('INVALID_SESSION', 'The saved session could not be read.'); }
  requireCondition(state?.schemaVersion === 2 && GAME_IDS.includes(state.gameId) &&
    ['active', 'complete', 'ended'].includes(state.status) &&
    (state.status !== 'active' || ACTIVE_PHASES.includes(state.phase)), 'INVALID_SESSION', 'The saved session version is unsupported.');
  normalizedSettings(state.settings);
  state.signals ??= { skippedTags: {} };
  state.journey ??= { path: 'wonder', paths: [] };
  if (!Array.isArray(state.revealedRoles)) state.revealedRoles = state.revealed ? [state.role] : [];
  requireCondition(state.revealedRoles.every(role => ROLES.includes(role)), 'INVALID_SESSION', 'Saved reveal permissions are invalid.');
  requireCondition(Number.isInteger(state.version) && state.version >= 0 && Number.isInteger(state.rounds) && state.rounds >= 1 && state.rounds <= (state.settings?.untimed ? MAX_CONTENT : 60) &&
    Number.isInteger(state.roundIndex) && state.roundIndex >= 0 && state.roundIndex <= state.rounds &&
    ROLES.includes(state.role) && ROLES.includes(state.activeRole) && typeof state.revealed === 'boolean', 'INVALID_SESSION', 'Saved session progress is invalid.');
  for (const field of ['deck', 'pool', 'history', 'shownIds', 'outcomes', 'achievements', 'doors', 'route', 'adaptiveTags']) {
    requireCondition(Array.isArray(state[field]) && state[field].length <= MAX_CONTENT, 'INVALID_SESSION', 'Saved session data is incomplete.');
  }
  for (const card of [...state.deck, ...state.pool]) validateCard(card);
  if (state.current) validateCard(state.current);
  requireCondition(state.score && ['matches', 'attempts', 'completed'].every(key => Number.isInteger(state.score[key]) && state.score[key] >= 0) &&
    state.score.matches <= state.score.attempts && state.score.completed <= state.roundIndex,
  'INVALID_SESSION', 'Saved scores are invalid.');
  requireCondition(state.answers && typeof state.answers === 'object' && !Array.isArray(state.answers) &&
    state.consents && typeof state.consents === 'object' && state.revealProposals && typeof state.revealProposals === 'object' &&
    state.stageProgress && Number.isInteger(state.stageProgress.unlocked) && Array.isArray(state.stageProgress.completed),
  'INVALID_SESSION', 'Saved private state is incomplete.');
  if (state.status === 'active') {
    requireCondition(state.roundIndex < state.rounds, 'INVALID_SESSION', 'Active session has no remaining round.');
    if (state.gameId !== 'curtain') requireCondition(state.current && state.deck[state.roundIndex]?.id === state.current.id, 'INVALID_SESSION', 'The saved current card is missing.');
  }
  return state;
}

// Reconcile saved shipped prompts with editorial changes. Completed rounds remain
// private history; an edited/replaced current prompt cannot inherit old secrets.
export function refreshSessionContent(serialized, catalog, retiredIDs = new Set()) {
  const state = restoreSession(serialized);
  if (state.status !== 'active' || !['story', 'afterhours'].includes(state.gameId)) return state;
  const latest = new Map(catalog.map(card => [card.id, card]));
  const retired = retiredIDs instanceof Set ? retiredIDs : new Set(retiredIDs);
  const prefix = state.deck.slice(0, state.roundIndex);
  const floor = Math.max(1, ...prefix.map(card => card.stage));
  const refresh = original => {
    if (retired.has(original.id)) return null;
    const card = latest.get(original.id) ?? original; // Custom prompts stay local.
    if (card.game !== state.gameId || card.stage < floor || card.stage > state.settings.maxStage ||
        card.stage > state.settings.level || (card.age !== 0 && card.age !== state.settings.relationshipAge) ||
        card.tags.some(tag => state.settings.excludedTags.includes(tag))) return null;
    return structuredClone(card);
  };
  const seen = new Set(prefix.map(card => card.id));
  const remaining = state.deck.slice(state.roundIndex).map(refresh).filter(card => {
    if (!card || seen.has(card.id)) return false;
    seen.add(card.id); return true;
  }).sort((a, b) => a.stage - b.stage);
  // Deletions can change turn parity. Reorder within a stage instead of assigning
  // a wife-only prompt to the husband, or advancing to a more intimate stage.
  for (let index = 0; index < remaining.length; index++) {
    const role = (state.roundIndex + index) % 2 === 0 ? 'husband' : 'wife';
    if (roleEligible(remaining[index], role)) continue;
    const swap = remaining.findIndex((card, candidate) => candidate > index && card.stage === remaining[index].stage && roleEligible(card, role));
    if (swap < 0) { remaining.splice(index, 1); index--; }
    else [remaining[index], remaining[swap]] = [remaining[swap], remaining[index]];
  }
  const originalCurrent = state.current;
  state.deck = [...prefix, ...remaining];
  const pooled = new Set();
  state.pool = state.pool.map(refresh).filter(card => {
    if (!card || pooled.has(card.id)) return false;
    pooled.add(card.id); return true;
  });
  state.rounds = Math.max(1, state.deck.length);
  if (!remaining.length) {
    state.status = 'complete'; state.phase = 'result'; state.current = null;
    state.revealed = false; state.doors = []; clearPrivateRound(state);
  } else if (JSON.stringify(originalCurrent) !== JSON.stringify(remaining[0])) {
    loadRound(state);
  }
  return state;
}
