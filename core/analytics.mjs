export const EVENT_NAMES = new Set(['app_opened','onboarding_started','onboarding_completed','game_selected','session_started','first_interaction_completed','first_reveal_completed','stage_completed','challenge_completed','card_skipped','session_completed','session_abandoned','session_resumed','achievement_unlocked','paywall_viewed','purchase_started','purchase_completed','purchase_cancelled','purchase_restored']);
const GAMES = new Set(['story','mind','lines','moments','unspoken','sync','timed','curtain','messages','afterhours']);
const ACHIEVEMENTS = new Set(['first-story','same-wave','different-night','ten-moments','discover-us','new-story']);
export function analyticsEvent(name, properties = {}, now = Date.now()) {
  if (!EVENT_NAMES.has(name) || !Number.isFinite(now)) return null;
  const event = { name, at: new Date(now).toISOString() };
  if (GAMES.has(properties.game)) event.game = properties.game;
  if (Number.isInteger(properties.stage) && properties.stage >= 1 && properties.stage <= 5) event.stage = properties.stage;
  if (Number.isFinite(properties.elapsedSeconds)) event.elapsedSeconds = Math.min(86400, Math.max(0, Math.round(properties.elapsedSeconds)));
  if (Number.isInteger(properties.rounds) && properties.rounds >= 0 && properties.rounds <= 60) event.rounds = properties.rounds;
  if (ACHIEVEMENTS.has(properties.achievement)) event.achievement = properties.achievement;
  // Never copy arbitrary properties, IDs, content, relationship age, names or URLs.
  return event;
}
export function track(queue, consent, name, properties, now) {
  if (consent !== true) return [];
  const event = analyticsEvent(name, properties, now);
  return event ? [...queue, event].slice(-1000) : queue;
}
export function exportAnalytics(queue) {
  return { schema: 1, storage: 'local-only', events: queue.map(event => analyticsEvent(event.name, event, Date.parse(event.at))).filter(Boolean) };
}
