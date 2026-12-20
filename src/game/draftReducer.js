import { SLOTS, START_REROLLS } from './constants';
import { allowedSlots, makePick } from './draft';

export const initDraft = (mode) => ({
  mode,
  picks: {}, // slotId -> pick
  spin: null, // { club, decade } once spun
  spinning: null, // 'full' | 'club' | 'decade' while the spin animates
  selected: null, // player waiting to be placed
  rerolls: { ...START_REROLLS },
  message: '', // screen-reader announcement for the last action
});

/**
 * Draft state machine.
 *   spinStart -> spinDone -> select -> place -> (spinStart ...)
 * Randomness lives outside the reducer: the caller chooses the spin result.
 */
export function draftReducer(state, action) {
  switch (action.type) {
    case 'spinStart': {
      const { kind } = action;
      return {
        ...state,
        spinning: kind,
        selected: null,
        spin: kind === 'full' ? null : state.spin,
        rerolls:
          kind === 'full' ? state.rerolls : { ...state.rerolls, [kind]: state.rerolls[kind] - 1 },
      };
    }
    case 'spinDone':
      return {
        ...state,
        spinning: null,
        spin: { club: action.club, decade: action.decade },
        message: `${action.clubName}, ${action.decade}s.`,
      };
    case 'select':
      return { ...state, selected: action.player, message: `Choose a spot for ${action.player.name}.` };
    case 'cancel':
      return { ...state, selected: null };
    case 'place': {
      const { selected, spin, picks } = state;
      const slot = SLOTS.find((s) => s.id === action.slotId);
      if (!selected || !slot || picks[slot.id]) return state;
      const { slots, outOfPosition } = allowedSlots(selected, picks);
      if (!slots.includes(slot)) return state;
      return {
        ...state,
        picks: { ...picks, [slot.id]: makePick(selected, spin, outOfPosition) },
        spin: null,
        selected: null,
        message: `${selected.name} placed at ${slot.label}.`,
      };
    }
    default:
      return state;
  }
}
