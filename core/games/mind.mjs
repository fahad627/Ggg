import { handoff, requirePhase, requireRole, optionValue, opposite, compareChoices } from '../shared.mjs';

export const mind = {
  reveal(state) { state.phase = 'answer'; },
  handle(state, event) {
    if (event.type === 'answer') {
      requirePhase(state, ['answer']);
      requireRole(state, event, state.role);
      state.answers[state.role] = optionValue(state, event.value);
      handoff(state, 'guess', opposite(state.role));
      return true;
    }
    if (event.type === 'guess') {
      requirePhase(state, ['guess']);
      requireRole(state, event, opposite(state.role));
      state.answers[opposite(state.role)] = optionValue(state, event.value);
      compareChoices(state);
      return true;
    }
    return false;
  },
  canComplete(state) { return state.phase === 'result'; },
};
