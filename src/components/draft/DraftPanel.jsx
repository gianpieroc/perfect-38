import { CLUBS } from '../../data/clubs';
import { SQUAD_SIZE } from '../../game/constants';
import { allowedSlots, pickCount } from '../../game/draft';
import CandidateList from './CandidateList';
import SpinCard from './SpinCard';

function Progress({ done }) {
  return (
    <div className="progress" role="img" aria-label={`${done} of ${SQUAD_SIZE} picked`}>
      {Array.from({ length: SQUAD_SIZE }, (_, i) => (
        <i key={i} className={i < done ? 'on' : ''} />
      ))}
    </div>
  );
}

/** What the spin card shows: the result, or the flickering ticker for the part being rerolled. */
function shownSpin(state, ticker) {
  const { spin, spinning } = state;
  if (!spinning) return spin;
  return {
    club: spinning !== 'decade' && ticker ? ticker.club : spin && CLUBS[spin.club].name,
    decade: spinning !== 'club' && ticker ? ticker.decade : spin?.decade,
    isLabel: true,
  };
}

export default function DraftPanel({ state, ticker, rerolls, onSpin, onSelect, onCancel }) {
  const { spin, spinning, selected, picks, mode } = state;
  const done = pickCount(picks);
  const blind = mode === 'blind';

  let card;
  if (!spin && !spinning) {
    card = <SpinCard empty title="Ready" subtitle="Spin for a club and a decade" />;
  } else {
    const shown = shownSpin(state, ticker);
    const title = shown?.isLabel ? shown.club || '\u2026' : CLUBS[shown.club].name;
    const subtitle = shown?.decade ? `${shown.decade}s` : '\u2026';
    card = (
      <SpinCard title={title} subtitle={subtitle} busy={!!spinning} empty={!spin}>
        {spin && (
          <div className="rerolls">
            <button
              type="button"
              className="btn small"
              disabled={!rerolls.club || !!spinning}
              onClick={() => onSpin('club')}
            >
              Reroll club ({state.rerolls.club})
            </button>
            <button
              type="button"
              className="btn small"
              disabled={!rerolls.decade || !!spinning}
              onClick={() => onSpin('decade')}
            >
              Reroll decade ({state.rerolls.decade})
            </button>
          </div>
        )}
      </SpinCard>
    );
  }

  return (
    <div className="panel">
      <Progress done={done} />
      <p className="count">
        Pick <b>{Math.min(done + 1, SQUAD_SIZE)}</b> of {SQUAD_SIZE}
      </p>
      {card}

      {!spin && (
        <div>
          <button
            type="button"
            id="spin-btn"
            className="btn primary"
            disabled={!!spinning}
            onClick={() => onSpin('full')}
          >
            Spin
          </button>
        </div>
      )}

      {spin && (
        <>
          {selected ? (
            <p className="hint">
              <b>{selected.name}</b> &mdash; tap a highlighted spot on the pitch.
              {allowedSlots(selected, picks).outOfPosition &&
                ' No natural spot is open, so he plays out of position at 80%.'}{' '}
              <button type="button" className="link" onClick={onCancel}>
                Choose someone else
              </button>
            </p>
          ) : (
            <p className="hint">Choose one player.</p>
          )}
          <CandidateList
            spin={spin}
            picks={picks}
            selected={selected}
            blind={blind}
            disabled={!!spinning}
            onSelect={onSelect}
          />
        </>
      )}
    </div>
  );
}
