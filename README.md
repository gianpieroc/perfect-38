# Perfect 38

A football draft game. Spin a club and a decade, draft one player into each of eleven spots in a 4-3-3, then your XI plays a simulated 38-game league season. Win every match to go 38-0.

## Play

Open `index.html` in a browser. It is a single self-contained file (fonts load from Google Fonts), with no build step.

## How it works

- **Spin**: you get a random club and decade.
- **Pick**: choose one player from that squad.
- **Place**: put him in an open spot. Out-of-position players play at 80% of their rating.
- **Rerolls**: one club reroll and one decade reroll for the whole draft.
- **Season**: 38 matches, each side of Poisson goals driven by your attack and defence against 19 opponents of varying strength.

Modes:
- **Classic** shows every rating.
- **Blind** hides ratings until the season ends.

## Data

Ratings in `index.html` (`CLUBS`) are editorial estimates of a player's level at that club in that decade, not official data. Each entry is `[name, position, rating]`. To add a squad, add a decade under a club, or a new club.

Tuning lives in `K` (how strongly rating gaps affect goals), `OOP` (out-of-position multiplier) and `OPP` (opponent strengths).
