import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createSession, transition, publicView, restoreSession, serializeSession, GAME_IDS } from '../core/game-engine.mjs';

const options = [
  { id: 'a', label: { ar: 'قهوة', en: 'Coffee' } },
  { id: 'b', label: { ar: 'شاي', en: 'Tea' } },
  { id: 'c', label: { ar: 'عصير', en: 'Juice' } },
];

function library(game, extra = {}) {
  return Array.from({ length: 30 }, (_, index) => ({
    id: `${game}-${index}`,
    game,
    stage: Math.floor(index / 6) + 1,
    age: 0,
    kind: ['mind', 'sync'].includes(game) ? 'choice' : ['timed', 'unspoken'].includes(game) ? 'action' : game === 'messages' ? 'message' : 'question',
    title: { ar: `عنوان ${index}`, en: `Title ${index}` },
    text: { ar: `سؤال ${index}`, en: `Prompt ${index}` },
    options,
    duration: 5,
    tags: [index % 2 ? 'fun' : 'connection'],
    role: 'either',
    premium: false,
    ...extra,
  }));
}

function session(game, settings = {}, extra = {}) {
  return createSession(game, { rounds: 5, ...settings }, library(game, extra), [], () => 0.5);
}

function act(state, type, fields = {}) {
  return transition(state, { type, role: state.activeRole, ...fields });
}

function reveal(state) {
  return act(state, 'reveal');
}

function finishRound(state) {
  if (state.phase === 'doors') state = act(state, 'choose-door', { door: state.doors[0].id });
  else if (state.phase === 'hidden') state = reveal(state);
  switch (state.gameId) {
    case 'mind':
      state = act(state, 'answer', { value: 'a' });
      state = reveal(state);
      state = act(state, 'guess', { value: 'a' });
      break;
    case 'sync':
      state = act(state, 'answer', { value: 'a' });
      state = reveal(state);
      state = act(state, 'answer', { value: 'a' });
      break;
    case 'lines':
    case 'messages':
      state = act(state, 'answer', { value: 'A private loving answer.' });
      state = reveal(state);
      state = act(state, 'answer', { value: 'Another private answer.' });
      if (state.gameId === 'messages') {
        state = act(state, 'set-reveal-time', { revealAt: 2000, now: 1000, role: 'husband' });
        state = act(state, 'set-reveal-time', { revealAt: 2000, now: 1000, role: 'wife' });
        state = act(state, 'reveal-messages', { now: 2000 });
      }
      break;
    case 'moments':
      state = act(state, 'answer', { value: { label: 'Our first trip', date: '2020-01-01' } });
      state = reveal(state);
      state = act(state, 'answer', { value: { label: 'Our picnic', date: '2022-01-01' } });
      state = act(state, 'order', { value: [state.role, state.role === 'husband' ? 'wife' : 'husband'] });
      break;
    case 'unspoken':
      state = act(state, 'start-timer', { now: 1000 });
      state = act(state, 'guess', { value: 'Coffee' });
      state = act(state, 'judge', { success: true, role: state.role });
      break;
    case 'timed':
      state = act(state, 'start-timer', { now: 1000 });
      state = act(state, 'timer-expired', { now: 6000 });
      break;
  }
  return act(state, 'done', { role: state.role });
}

for (const game of GAME_IDS) {
  test(`${game} has a complete playable session with alternating openers`, () => {
    let state = session(game);
    const roles = [];
    while (state.status === 'active') {
      roles.push(state.role);
      assert.equal(publicView(state, state.activeRole).current, null);
      state = finishRound(state);
    }
    assert.deepEqual(roles, ['husband', 'wife', 'husband', 'wife', 'husband']);
    assert.equal(state.status, 'complete');
    assert.equal(state.score.completed, 5);
    assert.equal(new Set(state.outcomes.map(outcome => outcome.cardId)).size, 5);
    assert.ok(state.achievements.includes('different-night'));
    assert.deepEqual(state.answers, {});
  });
}

test('story visits five ordered islands and unlocks one at a time', () => {
  let state = session('story', { rounds: 10 });
  const stages = [];
  while (state.status === 'active') {
    stages.push(state.stage);
    assert.equal(state.stageProgress.unlocked, state.stage);
    state = finishRound(state);
  }
  assert.deepEqual(stages, [1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  assert.deepEqual(state.stageProgress.completed, [1, 2, 3, 4, 5]);
  assert.ok(state.achievements.includes('first-story'));
  assert.ok(state.achievements.includes('ten-moments'));
});

test('free story preview stays entirely in stage one', () => {
  let state = session('story', { rounds: 3, maxStage: 1 });
  while (state.status === 'active') {
    assert.equal(state.stage, 1);
    state = finishRound(state);
  }
  assert.equal(state.outcomes.length, 3);
  assert.deepEqual(state.stageProgress.completed, [1]);
});

test('hidden cards expose neither current prompt nor future deck', () => {
  const state = session('mind');
  const view = publicView(state, 'wife');
  assert.equal(view.current, null);
  assert.equal(view.revealed, false);
  assert.equal(view.deck, undefined);
  assert.equal(view.pool, undefined);
  assert.ok(!view.availableActions.includes('reveal'));
  assert.ok(!JSON.stringify(view).includes('Prompt 0'));
  assert.throws(() => act(state, 'reveal', { role: 'wife' }), { code: 'WRONG_ROLE' });
});

test('handoff requires the second player to reveal before guessing', () => {
  let state = reveal(session('mind'));
  assert.equal(publicView(state, 'wife').current, null);
  assert.ok(publicView(state, 'husband').current);
  state = act(state, 'answer', { value: 'a' });
  assert.equal(state.phase, 'hidden');
  assert.equal(state.handoffPhase, 'guess');
  assert.equal(state.activeRole, 'wife');
  assert.equal(publicView(state, 'wife').current, null);
  assert.deepEqual(publicView(state, 'wife').answers, {});
  assert.equal(publicView(state, 'husband').answers.husband, 'a');
  assert.throws(() => act(state, 'guess', { value: 'a' }), { code: 'INVALID_PHASE' });
  assert.throws(() => act(state, 'reveal', { role: 'husband' }), { code: 'WRONG_ROLE' });
  state = reveal(state);
  assert.equal(state.phase, 'guess');
  state = act(state, 'guess', { value: 'a' });
  assert.deepEqual(publicView(state, 'wife').answers, { husband: 'a', wife: 'a' });
  assert.equal(state.score.matches, 1);
  assert.equal(state.history.length, 1);
});

test('different guesses count attempts without a penalty or false match', () => {
  let state = reveal(session('mind'));
  state = act(state, 'answer', { value: 'a' });
  state = reveal(state);
  state = act(state, 'guess', { value: 'b' });
  assert.equal(state.result.match, false);
  assert.deepEqual(state.score, { matches: 0, attempts: 1, completed: 0 });
});

test('sync choices remain secret until both players answer and adapt the next topic', () => {
  let state = reveal(session('sync'));
  state = act(state, 'answer', { value: 'b' });
  assert.deepEqual(publicView(state, 'wife').answers, {});
  state = reveal(state);
  state = act(state, 'answer', { value: 'b' });
  assert.equal(state.result.match, true);
  const tags = [...state.current.tags];
  state = act(state, 'next', { role: state.role });
  assert.ok(state.current.tags.some(tag => tags.includes(tag)));
  assert.equal(state.phase, 'hidden');
});

test('completion phrases are private until both are written and discarded after the round', () => {
  let state = reveal(session('lines'));
  state = act(state, 'answer', { value: 'I feel heard when you listen.' });
  assert.deepEqual(publicView(state, 'wife').answers, {});
  state = reveal(state);
  state = act(state, 'answer', { value: 'I enjoy our walks.' });
  assert.equal(publicView(state, 'husband').answers.wife, 'I enjoy our walks.');
  state = act(state, 'next', { role: state.role });
  assert.deepEqual(state.answers, {});
  assert.ok(!serializeSession(state).includes('I feel heard'));
});

test('memories have real dates and chronological ordering rather than a generic question', () => {
  let state = reveal(session('moments'));
  assert.throws(() => act(state, 'answer', { value: { label: 'A day', date: '2023-02-29' } }), { code: 'INVALID_DATE' });
  state = act(state, 'answer', { value: { label: 'Trip', date: '2024-02-29' } });
  state = reveal(state);
  state = act(state, 'answer', { value: { label: 'Picnic', date: '2022-05-01' } });
  assert.equal(state.phase, 'ordering');
  const view = publicView(state, 'husband');
  assert.deepEqual(view.memories, [{ role: 'husband', label: 'Trip' }, { role: 'wife', label: 'Picnic' }]);
  assert.equal(view.answers.wife, undefined);
  state = act(state, 'order', { value: ['wife', 'husband'] });
  assert.equal(state.result.correct, true);
  assert.equal(state.score.matches, 1);
});

test('mime prompt is hidden from the guesser even after the performer opens it', () => {
  let state = reveal(session('unspoken'));
  assert.ok(publicView(state, 'husband').current.text.en);
  assert.equal(publicView(state, 'wife').current, null);
  state = act(state, 'start-timer', { now: 1000 });
  assert.equal(state.activeRole, 'wife');
  assert.equal(publicView(state, 'wife').current, null);
  state = act(state, 'guess', { value: 'A picnic' });
  assert.throws(() => act(state, 'judge', { role: 'wife', success: true }), { code: 'WRONG_ROLE' });
  state = act(state, 'judge', { role: 'husband', success: true });
  assert.equal(state.result.guess, 'A picnic');
  assert.ok(publicView(state, 'wife').current);
});

test('timed challenges do not start before consent or finish before the deadline', () => {
  let state = session('timed');
  assert.equal(state.timer, null);
  assert.throws(() => act(state, 'start-timer', { now: 1000 }), { code: 'INVALID_PHASE' });
  state = reveal(state);
  assert.equal(state.timer, null);
  assert.throws(() => act(state, 'done'), { code: 'INCOMPLETE_ROUND' });
  state = act(state, 'start-timer', { now: 1000 });
  assert.equal(state.timer.deadline, 6000);
  assert.throws(() => act(state, 'timer-expired', { now: 5999 }), { code: 'TIMER_RUNNING' });
  const restored = restoreSession(serializeSession(state));
  state = act(restored, 'timer-expired', { now: 6000 });
  state = act(state, 'done');
  assert.equal(state.roundIndex, 1);
  assert.equal(state.timer, null);
});

test('curtain doors choose different content and change the later route', () => {
  const initial = session('curtain');
  assert.equal(initial.phase, 'doors');
  assert.equal(initial.doors.length, 3);
  const dawn = act(initial, 'choose-door', { door: 'dawn' });
  const sky = act(initial, 'choose-door', { door: 'sky' });
  assert.notEqual(dawn.current.id, sky.current.id);
  assert.ok(sky.routeStage > dawn.routeStage);
  const next = act(sky, 'done');
  assert.equal(next.phase, 'doors');
  assert.ok(next.doors.every(door => door.card.id !== sky.current.id));
  assert.ok(next.doors.every(door => door.card.stage >= 2));
  assert.equal(publicView(next, 'wife').doors[0].card, undefined);
  assert.throws(() => act(initial, 'choose-door', { door: 'missing' }), { code: 'INVALID_DOOR' });
});

test('messages require both people to agree on a time before simultaneous reveal', () => {
  let state = reveal(session('messages'));
  state = act(state, 'answer', { value: 'A secret from husband' });
  state = reveal(state);
  state = act(state, 'answer', { value: 'A secret from wife' });
  assert.equal(state.phase, 'reveal-wait');
  assert.deepEqual(publicView(state, 'wife').answers, { wife: 'A secret from wife' });
  state = act(state, 'set-reveal-time', { revealAt: 3000, now: 1000, role: 'husband' });
  assert.throws(() => act(state, 'reveal-messages', { now: 4000 }), { code: 'CONSENT_REQUIRED' });
  state = act(state, 'set-reveal-time', { revealAt: 3000, now: 1000, role: 'wife' });
  assert.throws(() => act(state, 'reveal-messages', { now: 2999 }), { code: 'REVEAL_PENDING' });
  state = act(state, 'reveal-messages', { now: 3000 });
  assert.equal(publicView(state, 'husband').answers.wife, 'A secret from wife');
  state = act(state, 'delete-messages');
  assert.deepEqual(state.answers, {});
  assert.equal(state.result, null);
  assert.ok(!serializeSession(state).includes('A secret from'));
});

test('afterhours optional actions need explicit agreement from each player', () => {
  let state = reveal(session('afterhours', {}, { kind: 'action' }));
  assert.equal(state.phase, 'consent');
  assert.throws(() => act(state, 'done'), { code: 'INCOMPLETE_ROUND' });
  state = act(state, 'consent');
  assert.equal(state.phase, 'hidden');
  assert.equal(state.activeRole, 'wife');
  state = reveal(state);
  assert.equal(state.phase, 'consent');
  assert.throws(() => act(state, 'consent', { role: 'husband' }), { code: 'WRONG_ROLE' });
  state = act(state, 'consent');
  assert.equal(state.phase, 'timer-ready');
  assert.equal(state.activeRole, 'husband');
  state = act(state, 'done');
  assert.equal(state.roundIndex, 1);
});

test('skip is available before reveal without history or score penalties', () => {
  let state = session('mind');
  const initial = serializeSession(state);
  const firstId = state.current.id;
  state = act(state, 'skip');
  assert.equal(state.roundIndex, 1);
  assert.equal(state.role, 'wife');
  assert.equal(state.history.includes(firstId), false);
  assert.deepEqual(state.score, { matches: 0, attempts: 0, completed: 0 });
  assert.ok(initial.includes(firstId));
  assert.notEqual(state.current.id, firstId);
});

test('excluded topics, age tailoring and recent-card history affect selection', () => {
  const cards = library('mind').map((card, index) => ({ ...card, age: index % 3 === 0 ? 2 : 0 }));
  const first = createSession('mind', { relationshipAge: 2, rounds: 2, excludedTags: ['fun'] }, cards, [], () => 0.5);
  assert.ok(first.deck.every(card => !card.tags.includes('fun')));
  assert.equal(first.deck[0].age, 2);
  const second = createSession('mind', { relationshipAge: 2, rounds: 2, excludedTags: ['fun'] }, cards, first.deck.map(card => card.id), () => 0.5);
  assert.ok(second.deck.every(card => !first.deck.some(previous => previous.id === card.id)));
});

test('a stale event cannot overwrite another transition and errors leave the source unchanged', () => {
  const state = session('mind');
  const serialized = serializeSession(state);
  const updated = act(state, 'reveal', { expectedVersion: 0 });
  assert.equal(updated.version, 1);
  assert.equal(serializeSession(state), serialized);
  assert.throws(() => act(updated, 'answer', { value: 'a', expectedVersion: 0 }), { code: 'STALE_EVENT' });
  assert.throws(() => act(updated, 'answer', { value: 'missing' }), { code: 'INVALID_ANSWER' });
  assert.equal(updated.phase, 'answer');
  assert.deepEqual(updated.answers, {});
});

test('state restore validates saved JSON and preserves private handoff', () => {
  let state = reveal(session('lines'));
  state = act(state, 'answer', { value: 'Private text' });
  const restored = restoreSession(serializeSession(state));
  assert.equal(restored.phase, 'hidden');
  assert.equal(restored.handoffPhase, 'second-answer');
  assert.equal(publicView(restored, 'wife').current, null);
  assert.deepEqual(publicView(restored, 'wife').answers, {});
  assert.throws(() => restoreSession('{'), { code: 'INVALID_SESSION' });
  assert.throws(() => restoreSession('{"schemaVersion":1}'), { code: 'INVALID_SESSION' });
  const malformed = JSON.parse(serializeSession(state));
  malformed.roundIndex = 500;
  assert.throws(() => restoreSession(JSON.stringify(malformed)), { code: 'INVALID_SESSION' });
});

test('ending a private session removes drafts and prevents later actions', () => {
  let state = reveal(session('messages'));
  state = act(state, 'answer', { value: 'Erase this draft' });
  state = act(state, 'end');
  assert.equal(state.status, 'ended');
  assert.deepEqual(state.answers, {});
  assert.ok(!serializeSession(state).includes('Erase this draft'));
  assert.deepEqual(publicView(state, 'husband').availableActions, []);
  assert.throws(() => act(state, 'reveal'), { code: 'SESSION_FINISHED' });
});


test('message reveal time can be accepted after the proposed instant without bypassing consent', () => {
  let state = reveal(session('messages'));
  state = act(state, 'answer', { value: 'First private letter' });
  state = reveal(state);
  state = act(state, 'answer', { value: 'Second private letter' });
  assert.throws(() => act(state, 'set-reveal-time', { revealAt: 1000, now: 2000 }), { code: 'INVALID_TIME' });
  state = act(state, 'set-reveal-time', { role: 'husband', revealAt: 3000, now: 2000 });
  state = act(state, 'set-reveal-time', { role: 'wife', revealAt: 3000, now: 3500 });
  state = act(state, 'reveal-messages', { now: 3500 });
  assert.equal(state.phase, 'result');
});

test('uneven stage inventory shortens a story while preserving all five islands', () => {
  const cards = library('story').filter(card => card.stage !== 2 || card.id === 'story-6');
  const state = createSession('story', { rounds: 10 }, cards, [], () => 0.5);
  assert.ok(state.rounds < 10);
  assert.deepEqual([...new Set(state.deck.map(card => card.stage))], [1, 2, 3, 4, 5]);
});


test('the release content library starts every game for all five relationship lengths', async () => {
  const content = JSON.parse(await readFile(new URL('../content/library.json', import.meta.url), 'utf8'));
  for (const relationshipAge of [1, 2, 3, 4, 5]) {
    for (const game of GAME_IDS) {
      const state = createSession(game, { rounds: 10, relationshipAge }, content);
      assert.equal(state.status, 'active');
      assert.equal(publicView(state, state.activeRole).current, null);
      assert.ok(state.rounds >= 5);
      assert.equal(new Set(state.deck.map(card => card.id)).size, state.deck.length);
      if (game === 'story') assert.deepEqual([...new Set(state.deck.map(card => card.stage))], [1, 2, 3, 4, 5]);
    }
  }
});


test('sync ignores broad tags and explores another subtype after different choices', () => {
  const cards = library('sync').map((card, index) => ({
    ...card,
    tags: ['preferences', 'plans', index === 2 ? 'adventure' : 'home'],
  }));
  let state = createSession('sync', { rounds: 5 }, cards, [], () => 0.5);
  state = reveal(state);
  state = act(state, 'answer', { value: 'a' });
  state = reveal(state);
  state = act(state, 'answer', { value: 'b' });
  assert.deepEqual(state.adaptiveTags, ['home']);
  assert.equal(state.adaptiveMode, 'different');
  state = act(state, 'next', { role: state.role });
  assert.ok(state.current.tags.includes('adventure'));
});
