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
});
