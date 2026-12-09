import { requirePhase, requireRole, requireCondition, startTimer, expireTimer } from '../shared.mjs';

export const DOOR_IDS = ['dawn', 'tide', 'sky'];

export const curtain = {
  reveal(state) {
    state.phase = state.current.kind === 'action' ? 'timer-ready' : 'answer';
  },
  handle(state, event) {
    if (event.type === 'choose-door') {
      requirePhase(state, ['doors']);
      requireRole(state, event, state.role);
      const door = state.doors.find(item => item.id === event.door);
      requireCondition(door, 'INVALID_DOOR', 'Choose one of the available doors.');
      state.current = structuredClone(door.card);
      state.revealed = true;
      state.route.push({ door: door.id, cardId: door.card.id, stage: door.card.stage });
      state.journey ??= { path: 'wonder', paths: [] };
      state.journey.path = door.path ?? 'wonder';
      state.journey.paths.push({ stage: door.card.stage, path: state.journey.path });
      const step = Math.max(0, DOOR_IDS.indexOf(door.id));
      state.routeStage = Math.min(5, Math.max(1, door.card.stage + step));
      state.phase = state.current.kind === 'action' ? 'timer-ready' : 'answer';
      return true;
    }
    if (event.type === 'start-timer') { startTimer(state, event); return true; }
    if (event.type === 'timer-expired') { expireTimer(state, event); return true; }
    return false;
  },
  canComplete(state) { return ['answer', 'timer-ready', 'timer-done'].includes(state.phase); },
};
