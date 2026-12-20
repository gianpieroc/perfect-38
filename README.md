# Perfect 38

A football draft game. Spin a club and a decade, draft one player into each of eleven spots in a 4-3-3, then your XI plays a simulated 38-game league season. Win every match to go 38-0.

Built with React and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm test         # unit and UI tests
npm run build    # production build in dist/
```

## How it plays

- **Spin**: you get a random club and decade.
- **Pick**: choose one player from that squad.
- **Place**: put him in an open spot. A player placed out of position plays at 80% of his rating.
- **Rerolls**: one club reroll and one decade reroll for the whole draft.
- **Season**: 38 matches, home and away against 19 opponents of varying strength. Goals are drawn from a Poisson model driven by your attack and defence ratings.

Modes: **Classic** shows every rating. **Blind** hides ratings until the season ends.

## Project layout

```
src/
  data/         clubs.js           squad data: club -> decade -> players
  game/         pure logic, no React
                constants.js       pitch slots, modes, season settings
                draft.js           who fits where, available spins, rerolls
                draftReducer.js    the draft state machine
                lines.js           XI -> attack / midfield / defence / keeper
                simulation.js      matches, seasons, odds
                verdict.js         season record -> headline
  hooks/        spin and season-reveal animation, clipboard, reduced motion
  lib/          formatting helpers and best-record storage
  components/
    start/      start screen and mode cards
    draft/      pitch, spin card, candidate list
    result/     season tiles, stats, lineup, verdict
    common/     shared pieces
  styles/       tokens, base, and one stylesheet per area
tests/          data checks, game logic, simulation, formatting, full UI runs
```

Game rules live in `src/game` and never touch the DOM or `Math.random` directly where tests need control, so they can be tested without a browser.

## Editing the data

Squad ratings in `src/data/clubs.js` are editorial estimates of a player's level at that club in that decade, not official data. Each row is `[name, position, rating]`. Add a decade under a club, or a whole new club; `tests/data.test.js` checks the shape.

Tuning lives in `src/game/constants.js`: `SEASON.sensitivity` (how much a rating gap matters), `OUT_OF_POSITION`, and the opponent strengths.

## GitHub Pages

Run the **Deploy to GitHub Pages** workflow from the Actions tab. Enable Pages first under Settings, Pages, Source: GitHub Actions.
