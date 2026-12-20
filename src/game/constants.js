/** Pitch spots for the 4-3-3. x/y are percentages of the pitch box (attack at the top). */
export const SLOTS = [
  { id: 'lw', label: 'LW', x: 16, y: 20, fits: ['LW', 'RW', 'ST'], line: 'att' },
  { id: 'st', label: 'ST', x: 50, y: 12, fits: ['ST', 'LW', 'RW', 'CAM'], line: 'att' },
  { id: 'rw', label: 'RW', x: 84, y: 20, fits: ['RW', 'LW', 'ST'], line: 'att' },
  { id: 'cm1', label: 'CM', x: 27, y: 42, fits: ['CM', 'CAM', 'CDM'], line: 'mid' },
  { id: 'cm2', label: 'CM', x: 73, y: 42, fits: ['CM', 'CAM', 'CDM'], line: 'mid' },
  { id: 'dm', label: 'DM', x: 50, y: 57, fits: ['CDM', 'CM'], line: 'mid' },
  { id: 'lb', label: 'LB', x: 13, y: 73, fits: ['LB', 'RB'], line: 'def' },
  { id: 'cb1', label: 'CB', x: 37, y: 76, fits: ['CB'], line: 'def' },
  { id: 'cb2', label: 'CB', x: 63, y: 76, fits: ['CB'], line: 'def' },
  { id: 'rb', label: 'RB', x: 87, y: 73, fits: ['RB', 'LB'], line: 'def' },
  { id: 'gk', label: 'GK', x: 50, y: 91, fits: ['GK'], line: 'gk' },
];

export const SQUAD_SIZE = SLOTS.length;

/** Order used to list a squad: keeper, defenders, midfield, attack. */
export const POSITION_ORDER = ['GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST'];

/** Order of lines in the final lineup list. */
export const LINE_ORDER = ['gk', 'def', 'mid', 'att'];

export const MODES = [
  {
    id: 'classic',
    title: 'Classic',
    description:
      'Every card shows its rating. Draft with the numbers in front of you and build the best XI you can.',
  },
  {
    id: 'blind',
    title: 'Blind',
    description:
      'No ratings until the final whistle. Draft on what you remember and see how well you judged.',
  },
];

export const START_REROLLS = { club: 1, decade: 1 };

export const SEASON = {
  /** Strength of the 19 opponents; every club is played home and away. */
  opponents: [86, 84, 83, 82, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66],
  /** How strongly a rating gap changes expected goals. */
  sensitivity: 0.06,
  baseGoalsFor: 1.35,
  baseGoalsAgainst: 1.0,
  homeBoost: 1.12,
  awayPenalty: 0.9,
};

export const SEASON_LENGTH = SEASON.opponents.length * 2;

/** A player placed out of position plays at this share of his rating. */
export const OUT_OF_POSITION = 0.8;
