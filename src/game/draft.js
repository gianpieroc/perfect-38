import { OUT_OF_POSITION, POSITION_ORDER, SLOTS } from './constants';

export const pickCount = (picks) => Object.keys(picks).length;

export const isPicked = (picks, name) => Object.values(picks).some((p) => p.name === name);

/**
 * Where can this player go? Natural spots first; when none is open he may take
 * any open spot, out of position.
 */
export function allowedSlots(player, picks) {
  const open = SLOTS.filter((s) => !picks[s.id]);
  const natural = open.filter((s) => s.fits.includes(player.pos));
  return natural.length
    ? { slots: natural, outOfPosition: false }
    : { slots: open, outOfPosition: true };
}

/** Every [club, decade] whose squad still has someone who is not in the XI. */
export function availableCombos(clubs, picks) {
  const combos = [];
  for (const club of Object.values(clubs)) {
    for (const [decade, squad] of Object.entries(club.decades)) {
      if (squad.some((p) => !isPicked(picks, p.name))) combos.push({ club: club.code, decade });
    }
  }
  return combos;
}

/** A squad sorted keeper first, then by line, then best first. */
export function sortedSquad(clubs, { club, decade }) {
  return [...clubs[club].decades[decade]].sort(
    (a, b) => POSITION_ORDER.indexOf(a.pos) - POSITION_ORDER.indexOf(b.pos) || b.ovr - a.ovr,
  );
}

export function makePick(player, spin, outOfPosition) {
  return {
    name: player.name,
    pos: player.pos,
    ovr: player.ovr,
    rating: outOfPosition ? Math.round(player.ovr * OUT_OF_POSITION) : player.ovr,
    outOfPosition,
    club: spin.club,
    decade: spin.decade,
  };
}

/** Which kind of rerolls are still possible from the current spin. */
export function rerollOptions(clubs, state) {
  const { spin, rerolls, picks } = state;
  if (!spin) return { club: false, decade: false };
  const combos = availableCombos(clubs, picks);
  return {
    club: rerolls.club > 0 && combos.some((c) => c.decade === spin.decade && c.club !== spin.club),
    decade: rerolls.decade > 0 && combos.some((c) => c.club === spin.club && c.decade !== spin.decade),
  };
}

/** Pick the next spin result for a spin of the given kind, or null if none exists. */
export function nextSpin(clubs, state, kind, rng = Math.random) {
  const combos = availableCombos(clubs, state.picks);
  const { spin } = state;
  let pool = combos;
  if (kind === 'club') pool = combos.filter((c) => c.decade === spin.decade && c.club !== spin.club);
  if (kind === 'decade') pool = combos.filter((c) => c.club === spin.club && c.decade !== spin.decade);
  return pool.length ? pool[Math.floor(rng() * pool.length)] : null;
}
