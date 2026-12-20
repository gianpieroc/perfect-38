import { formatRecord } from '../../lib/format';

export default function ModeCard({ mode, best, onSelect }) {
  return (
    <button type="button" className="mode" onClick={() => onSelect(mode.id)}>
      <h2>{mode.title}</h2>
      <p>{mode.description}</p>
      <span className="best">{best ? `Best ${formatRecord(best)}` : 'No best yet'}</span>
      <span className="go">Play {mode.title}</span>
    </button>
  );
}
