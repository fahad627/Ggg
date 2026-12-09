import { startTimer, expireTimer } from '../shared.mjs';

export const timed = {
  reveal(state) { state.phase = 'timer-ready'; },
  handle(state, event) {
    if (event.type === 'start-timer') { startTimer(state, event); return true; }
    if (event.type === 'timer-expired') { expireTimer(state, event); return true; }
    return false;
  },
  canComplete(state) { return state.phase === 'timer-done'; },
};
