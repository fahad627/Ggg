import { requirePhase, requireRole, requireCondition, startTimer, expireTimer, textValue, opposite } from '../shared.mjs';

export const unspoken = {
  reveal(state) { state.phase = 'timer-ready'; },
  handle(state, event) {
    if (event.type === 'start-timer') {
      startTimer(state, event);
      state.activeRole = opposite(state.role);
      return true;
    }
    if (event.type === 'timer-expired') {
      expireTimer(state, event);
      state.activeRole = state.role;
      return true;
    }
    if (event.type === 'guess') {
      requirePhase(state, ['timer-running']);
      requireRole(state, event, opposite(state.role));
      state.guess = textValue(event.value, 240);
      return true;
    }
    if (event.type === 'judge') {
      requirePhase(state, ['timer-running', 'timer-done']);
      requireRole(state, event, state.role);
      requireCondition(typeof event.success === 'boolean', 'INVALID_RESULT', 'Confirm whether the mime was guessed.');
      state.result = { success: event.success, guess: state.guess ?? '' };
      state.phase = 'result';
      state.activeRole = state.role;
      state.score.attempts += 1;
      if (event.success) state.score.matches += 1;
      return true;
    }
    return false;
  },
  canComplete(state) { return state.phase === 'result'; },
};
