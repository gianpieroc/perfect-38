import { useEffect, useState } from 'react';
import { SEASON_LENGTH } from '../../game/constants';
import { lineRatings } from '../../game/lines';
import { playSeason, seasonOdds } from '../../game/simulation';
import { verdictFor } from '../../game/verdict';
import { useSeasonReveal } from '../../hooks/useSeasonReveal';
import { formatRecord } from '../../lib/format';
import { saveBest } from '../../lib/storage';
import AppBar from '../common/AppBar';
import Lineup from './Lineup';
import SeasonStats from './SeasonStats';
import SeasonTiles from './SeasonTiles';
import Verdict from './Verdict';

function simulate(picks) {
  const lines = lineRatings(picks);
  const record = playSeason(lines);
  return { lines, record, odds: seasonOdds(lines), verdict: verdictFor(record) };
}

export default function ResultScreen({ mode, picks, onAgain, onHome }) {
  // The season is played once per result screen; the reveal below is only animation.
  const [result] = useState(() => simulate(picks));
  const { lines, record, odds, verdict } = result;
  const { shown, done, skip } = useSeasonReveal(SEASON_LENGTH);

  useEffect(() => {
    saveBest(mode, record);
  }, [mode, record]);

  return (
    <section className="result">
      <AppBar>
        <button type="button" className="link" onClick={onHome}>
          Home
        </button>
      </AppBar>

      <SeasonTiles
        matches={record.matches}
        shown={shown}
        modeName={mode === 'blind' ? 'Blind' : 'Classic'}
      />

      {done ? (
        <Verdict
          verdict={verdict}
          record={record}
          picks={picks}
          mode={mode}
          onAgain={onAgain}
          onHome={onHome}
        />
      ) : (
        <div className="actions">
          <button type="button" className="btn small" onClick={skip}>
            Skip to final table
          </button>
        </div>
      )}

      <p className="sr" aria-live="polite">
        {done ? `Season finished: ${formatRecord(record)}. ${verdict.title}.` : ''}
      </p>

      <div className="cols">
        <SeasonStats record={record} odds={odds} lines={lines} />
        <Lineup picks={picks} blind={mode === 'blind'} />
      </div>
    </section>
  );
}
