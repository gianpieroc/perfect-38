import { CLUBS } from '../../data/clubs';
import { isPicked, sortedSquad } from '../../game/draft';

export default function CandidateList({ spin, picks, selected, blind, disabled, onSelect }) {
  const clubName = CLUBS[spin.club].name;
  return (
    <ul className="cands">
      {sortedSquad(CLUBS, spin).map((player) => {
        const taken = isPicked(picks, player.name);
        return (
          <li key={player.name}>
            <button
              type="button"
              className="cand"
              aria-pressed={selected?.name === player.name}
              disabled={taken || disabled}
              onClick={() => onSelect(player)}
            >
              <span className="tag">{player.pos}</span>
              <span className="nm">
                {player.name}
                <span className="sub">
                  {taken ? 'Already in your XI' : `${clubName} \u00b7 ${spin.decade}s`}
                </span>
              </span>
              {blind ? (
                <span className="ovr hidden">??</span>
              ) : (
                <span className="ovr">{player.ovr}</span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
