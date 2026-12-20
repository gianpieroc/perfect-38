import { SLOTS } from '../../game/constants';
import { allowedSlots } from '../../game/draft';
import Slot from './Slot';

function PitchMarkings() {
  return (
    <svg viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
      <rect x="3" y="3" width="94" height="119" />
      <line x1="3" y1="62.5" x2="97" y2="62.5" />
      <circle cx="50" cy="62.5" r="10" />
      <rect x="27" y="3" width="46" height="17" />
      <rect x="39" y="3" width="22" height="7" />
      <rect x="27" y="105" width="46" height="17" />
      <rect x="39" y="115" width="22" height="7" />
    </svg>
  );
}

export default function Pitch({ picks, selected, blind, onPlace }) {
  const open = selected ? allowedSlots(selected, picks).slots : [];
  return (
    <div className="pitchcol">
      <div className="pitch">
        <PitchMarkings />
        {SLOTS.map((slot) => {
          const pick = picks[slot.id];
          const available = !pick && open.includes(slot);
          return (
            <Slot
              key={slot.id}
              slot={slot}
              pick={pick}
              available={available}
              dimmed={!!selected && !available}
              blind={blind}
              onPlace={onPlace}
            />
          );
        })}
      </div>
      <p className="pitchnote">4-3-3. Out-of-position players are marked OOP and play at 80%.</p>
    </div>
  );
}
