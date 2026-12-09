import { handoff, requirePhase, requireRole, optionValue, opposite, compareChoices } from '../shared.mjs';

export const sync = {
  reveal(state) { state.phase = 'answer'; },
  handle(state, event) {
    if (event.type !== 'answer') return false;
    requirePhase(state, ['answer', 'second-answer']);
    requireRole(state, event);
    state.answers[state.activeRole] = optionValue(state, event.value);
    if (state.phase === 'answer') {
      handoff(state, 'second-answer', opposite(state.role));
    } else {
      compareChoices(state);
      state.adaptiveTags = state.current.tags.filter(tag => !['preferences', 'plans'].includes(tag));
      state.adaptiveMode = state.result.match ? 'related' : 'different';
    }
    return true;
  },
  canComplete(state) { return state.phase === 'result'; },
};
