import { SEASON_LENGTH } from '../../game/constants';
import { formatOdds } from '../../lib/format';
import LineBars from './LineBars';

function Stat({ label, value, note }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {value}
        <small>{note}</small>
      </dd>
    </div>
  );
}

export default function SeasonStats({ record, odds, lines }) {
  const seasons = odds.seasons.toLocaleString();
  return (
    <div>
      <h3>Season</h3>
      <dl className="stats">
        <Stat label="Points" value={record.points} note={`of ${SEASON_LENGTH * 3}`} />
        <Stat
          label="Goals"
          value={`${record.goalsFor}\u2013${record.goalsAgainst}`}
          note={`for \u2013 against`}
        />
        <Stat
          label="Perfect odds"
          value={formatOdds(odds.perfect)}
          note={`of ${seasons} seasons with this XI`}
        />
        <Stat label="Unbeaten odds" value={formatOdds(odds.unbeaten)} note={`same ${seasons} seasons`} />
      </dl>
      <h3>Lines</h3>
      <LineBars lines={lines} />
    </div>
  );
}
