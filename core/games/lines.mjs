import { handoff, requirePhase, requireRole, textValue, opposite } from '../shared.mjs';

export const lines = {
  reveal(state) { state.phase = 'answer'; },
  handle(state, event) {
    if (event.type !== 'answer') return false;
    requirePhase(state, ['answer', 'second-answer']);
    requireRole(state, event);
    state.answers[state.activeRole] = textValue(event.value);
    if (state.phase === 'answer') {
      handoff(state, 'second-answer', opposite(state.role));
    } else {
      state.phase = 'result';
      state.result = { answers: { ...state.answers } };
      state.activeRole = state.role;
    }
    return true;
  },
  canComplete(state) { return ['result', 'followup'].includes(state.phase); },
};
