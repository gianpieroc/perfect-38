import { buildShareText, formatOdds, initials, surname } from '../src/lib/format';
import { loadBest, saveBest } from '../src/lib/storage';

describe('names', () => {
  it('finds surnames', () => {
    expect(surname('Raúl')).toBe('Raúl');
    expect(surname('Virgil van Dijk')).toBe('van Dijk');
    expect(surname('Marc-André ter Stegen')).toBe('ter Stegen');
    expect(surname('Cristiano Ronaldo')).toBe('Ronaldo');
  });
  it('makes initials', () => {
    expect(initials('Lionel Messi')).toBe('LM');
    expect(initials('Kaká')).toBe('K');
  });
});

describe('formatOdds', () => {
  it('formats small and large shares', () => {
    expect(formatOdds(0)).toBe('0%');
    expect(formatOdds(0.0004)).toBe('<0.1%');
    expect(formatOdds(0.052)).toBe('5.2%');
    expect(formatOdds(0.37)).toBe('37%');
  });
});

describe('buildShareText', () => {
  it('summarises the XI', () => {
    const slots = [{ id: 'gk', label: 'GK' }];
    const picks = { gk: { name: 'Manuel Neuer' } };
    const text = buildShareText({
      mode: 'blind',
      record: { won: 30, drawn: 4, lost: 4, points: 94 },
      verdictTitle: 'League champions',
      picks,
      slots,
    });
    expect(text).toBe('Perfect 38 (Blind): 30\u20134\u20134, 94 pts. League champions. XI: GK Neuer.');
  });
});

describe('best record storage', () => {
  it('keeps the better season', () => {
    expect(loadBest('classic')).toBeNull();
    saveBest('classic', { won: 20, drawn: 5, lost: 13 });
    saveBest('classic', { won: 18, drawn: 10, lost: 10 });
    expect(loadBest('classic')).toEqual({ won: 20, drawn: 5, lost: 13 });
    saveBest('classic', { won: 20, drawn: 8, lost: 10 });
    expect(loadBest('classic').drawn).toBe(8);
    saveBest('classic', { won: 25, drawn: 0, lost: 13 });
    expect(loadBest('classic').won).toBe(25);
  });
  it('keeps modes separate', () => {
    saveBest('blind', { won: 10, drawn: 0, lost: 28 });
    expect(loadBest('classic')).toBeNull();
  });
});
