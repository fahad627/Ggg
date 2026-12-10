import { startTimer, expireTimer } from '../shared.mjs';

export const timed = {
  reveal(state) { state.phase = state.settings.untimed ? 'answer' : 'timer-ready'; },
  handle(state, event) {
    if (event.type === 'start-timer') { startTimer(state, event); return true; }
    if (event.type === 'timer-expired') { expireTimer(state, event); return true; }
    return false;
  },
  canComplete(state) { return state.phase === 'timer-done' || (state.settings.untimed && state.phase === 'answer'); },
};
