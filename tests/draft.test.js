import { CLUBS } from '../src/data/clubs';
import { SLOTS } from '../src/game/constants';
import { allowedSlots, availableCombos, makePick, nextSpin, rerollOptions } from '../src/game/draft';
import { draftReducer, initDraft } from '../src/game/draftReducer';

const gk = { name: 'Test Keeper', pos: 'GK', ovr: 90 };
const cb = { name: 'Test Centre Back', pos: 'CB', ovr: 90 };

describe('allowedSlots', () => {
  it('offers natural spots first', () => {
    const { slots, outOfPosition } = allowedSlots(cb, {});
    expect(outOfPosition).toBe(false);
    expect(slots.map((s) => s.id)).toEqual(['cb1', 'cb2']);
  });

  it('falls back to any open spot when no natural spot is open', () => {
    const picks = { gk: makePick(gk, { club: 'RMA', decade: '2000' }, false) };
    const { slots, outOfPosition } = allowedSlots({ ...gk, name: 'Second Keeper' }, picks);
    expect(outOfPosition).toBe(true);
    expect(slots).toHaveLength(SLOTS.length - 1);
  });
});

describe('makePick', () => {
  it('scales the rating by 80% out of position', () => {
    expect(makePick(cb, { club: 'RMA', decade: '2000' }, true).rating).toBe(72);
    expect(makePick(cb, { club: 'RMA', decade: '2000' }, false).rating).toBe(90);
  });
});

describe('availableCombos and spins', () => {
  it('drops squads whose players are all taken', () => {
    const squad = CLUBS.MCI.decades['2000'];
    const picks = Object.fromEntries(squad.map((p, i) => [`s${i}`, { name: p.name }]));
    const combos = availableCombos(CLUBS, picks);
    expect(combos.some((c) => c.club === 'MCI' && c.decade === '2000')).toBe(false);
  });

  it('rerolling the club keeps the decade, rerolling the decade keeps the club', () => {
    const state = { ...initDraft('classic'), spin: { club: 'RMA', decade: '2010' } };
    for (let i = 0; i < 25; i += 1) {
      const c = nextSpin(CLUBS, state, 'club');
      expect(c.decade).toBe('2010');
      expect(c.club).not.toBe('RMA');
      const d = nextSpin(CLUBS, state, 'decade');
      expect(d.club).toBe('RMA');
      expect(d.decade).not.toBe('2010');
    }
  });

  it('disables rerolls that are used up', () => {
    const state = { ...initDraft('classic'), spin: { club: 'RMA', decade: '2010' } };
    expect(rerollOptions(CLUBS, state)).toEqual({ club: true, decade: true });
    state.rerolls = { club: 0, decade: 1 };
    expect(rerollOptions(CLUBS, state)).toEqual({ club: false, decade: true });
  });
});

describe('draftReducer', () => {
  const spun = () =>
    draftReducer(initDraft('classic'), { type: 'spinDone', club: 'RMA', decade: '2000', clubName: 'Real Madrid' });

  it('places a selected player and clears the spin', () => {
    let s = spun();
    s = draftReducer(s, { type: 'select', player: CLUBS.RMA.decades['2000'][0] });
    s = draftReducer(s, { type: 'place', slotId: 'gk' });
    expect(s.picks.gk.name).toBe('Iker Casillas');
    expect(s.spin).toBeNull();
    expect(s.selected).toBeNull();
  });

  it('refuses a spot the player does not fit while a natural one is open', () => {
    let s = spun();
    s = draftReducer(s, { type: 'select', player: CLUBS.RMA.decades['2000'][0] });
    const next = draftReducer(s, { type: 'place', slotId: 'st' });
    expect(next.picks.st).toBeUndefined();
  });

  it('spends a reroll only for club and decade spins', () => {
    const s = spun();
    expect(draftReducer(s, { type: 'spinStart', kind: 'full' }).rerolls).toEqual({ club: 1, decade: 1 });
    expect(draftReducer(s, { type: 'spinStart', kind: 'club' }).rerolls).toEqual({ club: 0, decade: 1 });
    expect(draftReducer(s, { type: 'spinStart', kind: 'decade' }).rerolls).toEqual({ club: 1, decade: 0 });
  });
});
