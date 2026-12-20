/**
 * Turn an XI into line ratings and the two numbers the match simulation uses.
 * `picks` maps slotId -> pick (with `rating`, already adjusted for position).
 */
export function lineRatings(picks) {
  const r = (id) => picks[id].rating;
  const attack = (r('lw') + r('rw') + r('st') * 1.2) / 3.2;
  const midfield = (r('dm') + r('cm1') + r('cm2')) / 3;
  const defence = (r('lb') + r('cb1') + r('cb2') + r('rb')) / 4;
  const keeper = r('gk');
  return {
    attack,
    midfield,
    defence,
    keeper,
    // Goals scored lean on attack, goals conceded on defence, midfield helps both.
    teamAttack: 0.7 * attack + 0.3 * midfield,
    teamDefence: 0.5 * defence + 0.2 * midfield + 0.3 * keeper,
  };
}
