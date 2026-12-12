import { story } from './story.mjs';
import { handoff, requireCondition, requirePhase, requireRole, textValue } from '../shared.mjs';

export const afterhours = {
  reveal(state) {
    state.phase = state.current.kind === 'action' && !(state.settings.untimed && state.current.tags.includes('spoken')) ? 'consent' : 'answer';
  },
  handle(state, event) {
    if (event.type === 'consent') {
      requirePhase(state, ['consent']);
      const role = event.role ?? state.activeRole;
      requireRole(state, event);
      requireCondition(!state.consents[role], 'ALREADY_ANSWERED', 'This player has already agreed.');
      state.consents[role] = true;
      if (state.consents.husband && state.consents.wife) {
        state.phase = state.settings.untimed ? 'answer' : 'timer-ready';
        state.activeRole = state.role;
      } else {
        handoff(state, 'consent', role === 'husband' ? 'wife' : 'husband');
      }
      return true;
    }
    if (event.type === 'answer') {
      requirePhase(state, ['answer']);
      requireRole(state, event);
      state.answers[state.role] = textValue(event.value);
      return true;
    }
    return story.handle(state, event);
  },
  canComplete(state) { return ['answer', 'timer-ready', 'timer-done'].includes(state.phase); },
};
