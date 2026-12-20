import { SLOTS } from '../../game/constants';
import { useCopyText } from '../../hooks/useCopyText';
import { buildShareText } from '../../lib/format';

export default function Verdict({ verdict, record, picks, mode, onAgain, onHome }) {
  const text = buildShareText({ mode, record, verdictTitle: verdict.title, picks, slots: SLOTS });
  const { copy, copied, failed } = useCopyText(text);
  return (
    <div className="verdict">
      <h2>{verdict.title}</h2>
      <p>{verdict.text}</p>
      <div className="actions">
        <button type="button" className="btn primary" onClick={onAgain}>
          Draft again
        </button>
        <button type="button" className="btn" onClick={copy}>
          {copied ? 'Copied' : 'Copy result'}
        </button>
        <button type="button" className="btn" onClick={onHome}>
          Home
        </button>
      </div>
      {failed && (
        <textarea
          className="sharebox"
          rows={3}
          readOnly
          value={text}
          aria-label="Result text to copy"
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}
