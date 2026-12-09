import { handoff, requirePhase, requireRole, requireCondition, textValue, opposite } from '../shared.mjs';

function memoryValue(value) {
  requireCondition(value && typeof value === 'object', 'INVALID_ANSWER', 'Add a memory and its date.');
  const label = textValue(value.label, 240);
  requireCondition(typeof value.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.date),
    'INVALID_DATE', 'Use a date in YYYY-MM-DD format.');
  const date = new Date(`${value.date}T00:00:00.000Z`);
  requireCondition(Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value.date,
    'INVALID_DATE', 'Choose a real calendar date.');
  return { label, date: value.date };
}

export const moments = {
  reveal(state) { state.phase = 'answer'; },
  handle(state, event) {
    if (event.type === 'answer') {
      requirePhase(state, ['answer', 'second-answer']);
      requireRole(state, event);
      state.answers[state.activeRole] = memoryValue(event.value);
      if (state.phase === 'answer') {
        handoff(state, 'second-answer', opposite(state.role));
      } else {
        state.phase = 'ordering';
        state.activeRole = state.role;
      }
      return true;
    }
    if (event.type === 'order') {
      requirePhase(state, ['ordering']);
      requireRole(state, event, state.role);
      requireCondition(Array.isArray(event.value) && event.value.length === 2 &&
        new Set(event.value).size === 2 && event.value.every(role => ['husband', 'wife'].includes(role)),
      'INVALID_ORDER', 'Place both memories in chronological order.');
      const [first, second] = event.value;
      const correct = state.answers[first].date <= state.answers[second].date;
      state.result = { correct, order: [...event.value], answers: structuredClone(state.answers) };
      state.phase = 'result';
      state.score.attempts += 1;
      if (correct) state.score.matches += 1;
      return true;
    }
    return false;
  },
  canComplete(state) { return state.phase === 'result'; },
};
