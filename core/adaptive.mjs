// Selection uses explicit preferences and coarse gameplay signals, never answer text.
export const PATHS = ['play', 'heart', 'wonder'];
export const PATH_TAGS = { play: ['play', 'adventure'], heart: ['appreciation', 'memories', 'support'], wonder: ['plans', 'expression', 'dreams'] };
export function adaptationScore(card, settings, signals = {}, path) {
  const avoidance = card.tags.reduce((sum, tag) => sum + Math.min(3, signals.skippedTags?.[tag] ?? 0), 0);
  const preferredKind = settings.preferredKinds?.includes(card.kind) ? 3 : 0;
  const pathMatch = PATH_TAGS[path]?.some(tag => card.tags.includes(tag)) ? 4 : 0;
  const moodMatch = settings.mood === 'playful' ? card.tags.includes('play') : settings.mood === 'calm' ? card.tags.some(tag => ['memories', 'appreciation', 'support'].includes(tag)) : false;
  return preferredKind + pathMatch + (moodMatch ? 2 : 0) - avoidance * 2;
}
export function recordOutcome(signals, card, done) {
  if (!card) return;
  signals.skippedTags ??= {};
  if (!done) for (const tag of card.tags) signals.skippedTags[tag] = Math.min(3, (signals.skippedTags[tag] ?? 0) + 1);
  // Completing a card is not evidence of liking its sensitive subject matter.
}
export function prioritizeRemaining(state) {
  const index = state.roundIndex;
  const candidate = state.deck[index];
  if (!candidate) return;
  if (index === 0 && candidate.intro) return;
  const role = index % 2 === 0 ? 'husband' : 'wife';
  const keepMechanic = state.settings.untimed && state.gameId === 'story' && state.pool.some(card => card.tags.includes('guessing'));
  let best = index;
  const path = state.journey?.paths?.length ? state.journey.path : undefined;
  const score = card => adaptationScore(card, state.settings, state.signals, path);
  for (let next = index + 1; next < state.deck.length; next++) {
    const card = state.deck[next];
    const otherRole = next % 2 === 0 ? 'husband' : 'wife';
    const fits = (item, player) => ['either', 'together', player].includes(item.role);
    if ((!keepMechanic || card.kind === candidate.kind) && card.stage === candidate.stage && fits(card, role) && fits(candidate, otherRole) && score(card) > score(state.deck[best])) best = next;
  }
  [state.deck[index], state.deck[best]] = [state.deck[best], state.deck[index]];
  // Short journeys have one planned card per island. Select from the already
  // filtered reserve too, otherwise a route could change only its closing copy.
  const used = new Set([...state.shownIds, ...state.deck.map(card => card.id)]);
  for (const card of state.pool ?? []) {
    if (used.has(card.id) || card.stage !== candidate.stage || !['either', 'together', role].includes(card.role)) continue;
    if (keepMechanic && card.kind !== candidate.kind) continue;
    if (!state.history.includes(state.deck[index].id) && state.history.includes(card.id)) continue;
    if (score(card) > score(state.deck[index])) state.deck[index] = card;
  }
}

export function keepsake(state) {
  // Only coarse achievements, never the names, card IDs, answers or private messages.
  const path = state.journey?.path ?? 'wonder';
  return { game: state.gameId, path, moments: state.score.completed, islands: state.stageProgress.completed.length,
    constellation: (state.score.completed + state.score.matches + (state.journey?.paths?.length ?? 0)) % 3,
    earned: state.score.completed > 0 };
}
