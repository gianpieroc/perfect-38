import { SEASON_LENGTH } from '../../game/constants';
import { formatRecord } from '../../lib/format';

/** Count results among the first `shown` matches. */
function tally(matches, shown) {
  const t = { won: 0, drawn: 0, lost: 0 };
  matches.slice(0, shown).forEach((m) => {
    if (m.result === 'w') t.won += 1;
    else if (m.result === 'd') t.drawn += 1;
    else t.lost += 1;
  });
  return t;
}

export default function SeasonTiles({ matches, shown, modeName }) {
  return (
    <>
      <p className="eyebrow">{modeName} &middot; {SEASON_LENGTH} matches</p>
      <h1 className="record" aria-live="off">
        {formatRecord(tally(matches, shown))}
        <small>Won &middot; Drawn &middot; Lost</small>
      </h1>
      <ul className="tiles" aria-label="Match results">
        {matches.map((m, i) => (
          <li
            key={i}
            className={i < shown ? m.result : undefined}
            title={
              i < shown
                ? `Match ${i + 1} \u00b7 ${m.home ? 'Home' : 'Away'} \u00b7 ${m.goalsFor}\u2013${m.goalsAgainst}`
                : undefined
            }
          />
        ))}
      </ul>
      <div className="legend">
        <span style={{ '--c': 'var(--win)' }}>Win</span>
        <span style={{ '--c': 'var(--draw)' }}>Draw</span>
        <span style={{ '--c': 'var(--loss)' }}>Loss</span>
      </div>
    </>
  );
}
