import { SEASON } from './constants';

export function poisson(lambda, rng = Math.random) {
  const limit = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k += 1;
    p *= rng();
  } while (p > limit);
  return k - 1;
}

export function shuffle(items, rng = Math.random) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Goals [for, against] in one match against an opponent of the given strength. */
export function playMatch(lines, opponent, home, rng = Math.random) {
  const s = SEASON;
  const goalsFor =
    s.baseGoalsFor *
    Math.exp(s.sensitivity * (lines.teamAttack - opponent)) *
    (home ? s.homeBoost : s.awayPenalty);
  const goalsAgainst =
    s.baseGoalsAgainst *
    Math.exp(s.sensitivity * (opponent - lines.teamDefence)) *
    (home ? s.awayPenalty : s.homeBoost);
  return [poisson(goalsFor, rng), poisson(goalsAgainst, rng)];
}

/** One 38-match season: every opponent once at home and once away, in random order. */
export function playSeason(lines, rng = Math.random) {
  const fixtures = [
    ...shuffle(SEASON.opponents, rng).map((o) => ({ opponent: o, home: true })),
    ...shuffle(SEASON.opponents, rng).map((o) => ({ opponent: o, home: false })),
  ];
  const record = { won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, matches: [] };
  for (const { opponent, home } of fixtures) {
    const [gf, ga] = playMatch(lines, opponent, home, rng);
    const result = gf > ga ? 'w' : gf === ga ? 'd' : 'l';
    record.goalsFor += gf;
    record.goalsAgainst += ga;
    if (result === 'w') record.won += 1;
    else if (result === 'd') record.drawn += 1;
    else record.lost += 1;
    record.matches.push({ result, goalsFor: gf, goalsAgainst: ga, home });
  }
  record.points = record.won * 3 + record.drawn;
  return record;
}

/** How often this XI goes 38-0 and how often it goes unbeaten, over n simulated seasons. */
export function seasonOdds(lines, n = 2000, rng = Math.random) {
  let perfect = 0;
  let unbeaten = 0;
  for (let i = 0; i < n; i += 1) {
    let won = 0;
    let lost = 0;
    for (const home of [true, false]) {
      for (const opponent of SEASON.opponents) {
        const [gf, ga] = playMatch(lines, opponent, home, rng);
        if (gf > ga) won += 1;
        else if (gf < ga) lost += 1;
      }
    }
    if (won === 38) perfect += 1;
    if (lost === 0) unbeaten += 1;
  }
  return { perfect: perfect / n, unbeaten: unbeaten / n, seasons: n };
}
