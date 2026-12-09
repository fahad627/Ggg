import { requirePhase, requireRole, startTimer, expireTimer, textValue } from '../shared.mjs';

export const story = {
  reveal(state) {
    state.phase = state.current.kind === 'action' ? 'timer-ready' : 'answer';
  },
  handle(state, event) {
    if (event.type === 'answer') {
      requirePhase(state, ['answer']);
      requireRole(state, event);
      state.answers[state.role] = textValue(event.value);
      return true;
    }
    if (event.type === 'start-timer') { startTimer(state, event); return true; }
    if (event.type === 'timer-expired') { expireTimer(state, event); return true; }
    return false;
  },
  canComplete(state) {
    return ['answer', 'timer-ready', 'timer-done'].includes(state.phase);
  },
};
