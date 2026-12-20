import { CLUBS } from '../../data/clubs';
import { LINE_ORDER, SLOTS } from '../../game/constants';

const ordered = [...SLOTS].sort((a, b) => LINE_ORDER.indexOf(a.line) - LINE_ORDER.indexOf(b.line));

export default function Lineup({ picks, blind }) {
  return (
    <div>
      <h3>Your XI{blind ? ' \u00b7 ratings revealed' : ''}</h3>
      <ul className="xi">
        {ordered.map((slot) => {
          const p = picks[slot.id];
          return (
            <li key={slot.id}>
              <span className="tag">{slot.label}</span>
              <span className="who">
                {p.name}
                <small>
                  {CLUBS[p.club].name} &middot; {p.decade}s
                </small>
              </span>
              <span className="r">
                {p.rating}
                {p.outOfPosition && <em>OOP</em>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
