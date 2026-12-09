export const ROLES = ['husband', 'wife'];
export const GAME_IDS = ['story', 'mind', 'lines', 'moments', 'unspoken', 'sync', 'timed', 'curtain', 'messages', 'afterhours'];

export class EngineError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'EngineError';
    this.code = code;
  }
}

export function requireCondition(condition, code, message) {
  if (!condition) throw new EngineError(code, message);
}

export function opposite(role) {
  return role === 'husband' ? 'wife' : 'husband';
}

export function requireRole(state, event, expected = state.activeRole) {
  if (event.role !== undefined) {
    requireCondition(ROLES.includes(event.role), 'INVALID_ROLE', 'Choose husband or wife.');
    requireCondition(event.role === expected, 'WRONG_ROLE', 'It is the other player’s turn.');
  }
}

export function requirePhase(state, phases) {
  requireCondition(phases.includes(state.phase), 'INVALID_PHASE', 'This action is unavailable at this point.');
}

export function textValue(value, maximum = 2000) {
  requireCondition(typeof value === 'string' && value.trim().length > 0 && value.length <= maximum,
    'INVALID_ANSWER', `Enter a nonempty answer of at most ${maximum} characters.`);
  return value.trim();
}

export function optionValue(state, value) {
  const answer = textValue(value, 80);
  requireCondition(state.current.options?.some(option => option.id === answer), 'INVALID_ANSWER', 'Choose an available option.');
  return answer;
}

export function eventTime(event) {
  const now = event.now ?? Date.now();
  requireCondition(Number.isFinite(now) && now >= 0, 'INVALID_TIME', 'Invalid action time.');
  return now;
}

export function startTimer(state, event) {
  requirePhase(state, ['timer-ready']);
  requireRole(state, event, state.role);
  const now = eventTime(event);
  const seconds = Math.min(180, Math.max(5, state.current.duration ?? 30));
  state.timer = { startedAt: now, deadline: now + seconds * 1000, seconds };
  state.phase = 'timer-running';
}

export function expireTimer(state, event) {
  requirePhase(state, ['timer-running']);
  const now = eventTime(event);
  requireCondition(now >= state.timer.deadline, 'TIMER_RUNNING', 'The timer is still running.');
  state.phase = 'timer-done';
}

export function compareChoices(state) {
  const match = state.answers.husband === state.answers.wife;
  state.result = { match, answers: { ...state.answers } };
  state.phase = 'result';
  state.score.attempts += 1;
  if (match) state.score.matches += 1;
  state.activeRole = state.role;
}

export function handoff(state, phase, role) {
  state.handoffPhase = phase;
  state.phase = 'hidden';
  state.activeRole = role;
  state.revealed = false;
}
