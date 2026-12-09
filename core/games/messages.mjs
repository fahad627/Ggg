import { handoff, requirePhase, requireRole, requireCondition, textValue, opposite, eventTime } from '../shared.mjs';

export const messages = {
  reveal(state) { state.phase = 'answer'; },
  handle(state, event) {
    if (event.type === 'answer') {
      requirePhase(state, ['answer', 'second-answer']);
      requireRole(state, event);
      state.answers[state.activeRole] = textValue(event.value);
      if (state.phase === 'answer') {
        handoff(state, 'second-answer', opposite(state.role));
      } else {
        state.phase = 'reveal-wait';
        state.activeRole = state.role;
      }
      return true;
    }
    if (event.type === 'set-reveal-time') {
      requirePhase(state, ['reveal-wait']);
      const now = eventTime(event);
      const role = event.role ?? state.activeRole;
      requireCondition(['husband', 'wife'].includes(role), 'INVALID_ROLE', 'Choose husband or wife.');
      const acceptsExisting = event.revealAt === state.revealProposals[opposite(role)] &&
        event.revealAt >= now - 86400000;
      requireCondition(Number.isFinite(event.revealAt) && event.revealAt <= now + 86400000 &&
        (event.revealAt >= now || acceptsExisting),
      'INVALID_TIME', 'Choose a reveal time within the next 24 hours or accept your partner’s proposed time.');
      state.revealProposals[role] = event.revealAt;
      state.revealAt = state.revealProposals.husband === state.revealProposals.wife ? event.revealAt : null;
      state.activeRole = opposite(role);
      return true;
    }
    if (event.type === 'reveal-messages') {
      requirePhase(state, ['reveal-wait']);
      requireCondition(state.revealAt !== null, 'CONSENT_REQUIRED', 'Both players must agree on the reveal time.');
      requireCondition(eventTime(event) >= state.revealAt, 'REVEAL_PENDING', 'The agreed reveal time has not arrived.');
      state.phase = 'result';
      state.result = { answers: { ...state.answers } };
      state.activeRole = state.role;
      return true;
    }
    return false;
  },
  canComplete(state) { return state.phase === 'result'; },
};
