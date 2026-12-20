import { cx, initials, surname } from '../../lib/format';

export default function Slot({ slot, pick, available, dimmed, blind, onPlace }) {
  const className = cx(
    'slot',
    pick && 'filled',
    pick?.outOfPosition && 'oop',
    available && 'avail',
    dimmed && 'dim',
  );
  const disc = pick ? (blind ? initials(pick.name) : pick.rating) : slot.label;
  return (
    <button
      type="button"
      className={className}
      style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
      disabled={!available}
      aria-label={pick ? `${slot.label}: ${pick.name}` : `${slot.label}, empty`}
      onClick={() => onPlace(slot.id)}
    >
      <span className={cx('disc', pick && blind && 'ini')}>{disc}</span>
      <span className="nm">{pick ? surname(pick.name) : ''}</span>
    </button>
  );
}
