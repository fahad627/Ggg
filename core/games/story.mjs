import { requirePhase, requireRole, requireCondition, handoff, opposite, startTimer, expireTimer, textValue } from '../shared.mjs';
import { sync } from './sync.mjs';
import { mind } from './mind.mjs';

export const story = {
  reveal(state) {
    if (state.current.kind === 'choice') { (state.current.tags.includes('guessing') ? mind : sync).reveal(state); return; }
    if ((state.settings.journeyEnabled || state.settings.untimed) && state.current.kind === 'action' && state.current.stage >= 4) { state.phase = 'consent'; return; }
    state.phase = state.current.kind === 'action' && !state.settings.untimed ? 'timer-ready' : 'answer';
  },
  handle(state, event) {
    if (state.current.kind === 'choice') return (state.current.tags.includes('guessing') ? mind : sync).handle(state, event);
    if (event.type === 'consent') {
      requirePhase(state, ['consent']); requireRole(state, event);
      requireCondition(!state.consents[state.activeRole], 'ALREADY_ANSWERED', 'This player already agreed.');
      state.consents[state.activeRole] = true;
      if (state.consents.husband && state.consents.wife) { state.phase = state.settings.untimed ? 'answer' : 'timer-ready'; state.activeRole = state.role; }
      else handoff(state, 'consent', opposite(state.activeRole));
      return true;
    }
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
    if (state.current.kind === 'choice') return state.phase === 'result';
    return ['answer', 'timer-ready', 'timer-done'].includes(state.phase);
  },
};
