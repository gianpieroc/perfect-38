import { CLUBS } from '../src/data/clubs';
import { POSITION_ORDER } from '../src/game/constants';

const squads = Object.values(CLUBS).flatMap((club) =>
  Object.entries(club.decades).map(([decade, players]) => ({ club, decade, players })),
);

describe('squad data', () => {
  it('has clubs and squads', () => {
    expect(Object.keys(CLUBS).length).toBeGreaterThanOrEqual(10);
    expect(squads.length).toBeGreaterThan(40);
  });

  it.each(squads.map((s) => [`${s.club.name} ${s.decade}s`, s]))('%s is well formed', (_, { players }) => {
    expect(players.length).toBeGreaterThan(0);
    for (const p of players) {
      expect(typeof p.name).toBe('string');
      expect(POSITION_ORDER).toContain(p.pos);
      expect(p.ovr).toBeGreaterThanOrEqual(60);
      expect(p.ovr).toBeLessThanOrEqual(100);
    }
    const names = players.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('can fill every spot of a 4-3-3 from the whole pool', () => {
    const all = squads.flatMap((s) => s.players);
    for (const pos of ['GK', 'CB', 'LB', 'RB', 'CM', 'ST']) {
      expect(all.some((p) => p.pos === pos)).toBe(true);
    }
  });

  it('lists the same player consistently across squads', () => {
    const seen = {};
    for (const { club, decade, players } of squads) {
      for (const p of players) {
        (seen[p.name] ??= []).push({ where: `${club.name} ${decade}s`, pos: p.pos });
      }
    }
    for (const [name, rows] of Object.entries(seen)) {
      const keeper = rows.map((r) => r.pos === 'GK');
      // A keeper is a keeper everywhere. Catches a typo'd position.
      expect(new Set(keeper).size, `${name}: ${JSON.stringify(rows)}`).toBe(1);
    }
  });

  it('gives most squads a keeper so the GK spot stays fillable', () => {
    const withKeeper = squads.filter((s) => s.players.some((p) => p.pos === 'GK'));
    expect(withKeeper.length / squads.length).toBeGreaterThan(0.85);
  });
});
