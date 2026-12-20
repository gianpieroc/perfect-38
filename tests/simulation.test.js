import { SEASON, SEASON_LENGTH } from '../src/game/constants';
import { lineRatings } from '../src/game/lines';
import { playSeason, poisson, seasonOdds, shuffle } from '../src/game/simulation';
import { verdictFor } from '../src/game/verdict';

/** A small seeded generator so these tests are repeatable. */
function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const xiOf = (rating) =>
  Object.fromEntries(
    ['lw', 'st', 'rw', 'cm1', 'cm2', 'dm', 'lb', 'cb1', 'cb2', 'rb', 'gk'].map((id) => [id, { rating }]),
  );

describe('lineRatings', () => {
  it('equals the rating when every player has it', () => {
    const l = lineRatings(xiOf(80));
    expect(l.attack).toBeCloseTo(80);
    expect(l.teamAttack).toBeCloseTo(80);
    expect(l.teamDefence).toBeCloseTo(80);
  });

  it('weights the striker above the wingers', () => {
    const picks = xiOf(80);
    picks.st = { rating: 100 };
    const withStriker = lineRatings(picks).attack;
    picks.st = { rating: 80 };
    picks.lw = { rating: 100 };
    expect(withStriker).toBeGreaterThan(lineRatings(picks).attack);
  });
});

describe('simulation', () => {
  it('poisson averages near its mean', () => {
    const rng = seeded(1);
    const n = 20000;
    let sum = 0;
    for (let i = 0; i < n; i += 1) sum += poisson(1.5, rng);
    expect(sum / n).toBeGreaterThan(1.45);
    expect(sum / n).toBeLessThan(1.55);
  });

  it('shuffle keeps every item', () => {
    expect(shuffle(SEASON.opponents, seeded(2)).sort()).toEqual([...SEASON.opponents].sort());
  });

  it('plays 38 matches whose totals add up', () => {
    const r = playSeason(lineRatings(xiOf(85)), seeded(3));
    expect(r.matches).toHaveLength(SEASON_LENGTH);
    expect(r.won + r.drawn + r.lost).toBe(38);
    expect(r.points).toBe(r.won * 3 + r.drawn);
    expect(r.matches.filter((m) => m.home)).toHaveLength(19);
    expect(r.matches.reduce((n, m) => n + m.goalsFor, 0)).toBe(r.goalsFor);
  });

  it('is deterministic for a given seed', () => {
    const l = lineRatings(xiOf(85));
    expect(playSeason(l, seeded(9))).toEqual(playSeason(l, seeded(9)));
  });

  it('rewards stronger squads', () => {
    const rng = seeded(4);
    const wins = (rating) => {
      let w = 0;
      for (let i = 0; i < 100; i += 1) w += playSeason(lineRatings(xiOf(rating)), rng).won;
      return w / 100;
    };
    expect(wins(95)).toBeGreaterThan(wins(85) + 3);
    expect(wins(85)).toBeGreaterThan(wins(75) + 3);
  });

  it('keeps a perfect season rare even for a superteam, and out of reach for an average one', () => {
    const top = seasonOdds(lineRatings(xiOf(96)), 3000, seeded(5));
    const avg = seasonOdds(lineRatings(xiOf(85)), 3000, seeded(6));
    expect(top.perfect).toBeGreaterThan(0.05);
    expect(top.perfect).toBeLessThan(0.3);
    expect(avg.perfect).toBe(0);
    expect(top.unbeaten).toBeGreaterThan(avg.unbeaten);
  });
});

describe('verdictFor', () => {
  const v = (won, drawn, lost) => verdictFor({ won, drawn, lost }).title;
  it('maps records to titles', () => {
    expect(v(38, 0, 0)).toBe('Perfect 38');
    expect(v(30, 8, 0)).toBe('Invincibles');
    expect(v(33, 2, 3)).toBe('Runaway champions');
    expect(v(28, 4, 6)).toBe('League champions');
    expect(v(22, 6, 10)).toBe('Title contenders');
    expect(v(16, 8, 14)).toBe('Top-four side');
    expect(v(11, 8, 19)).toBe('Mid-table');
    expect(v(5, 8, 25)).toBe('Relegation fight');
  });
});
