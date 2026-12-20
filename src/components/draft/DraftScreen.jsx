import { useEffect, useRef } from 'react';
import { CLUBS } from '../../data/clubs';
import { pickCount, rerollOptions } from '../../game/draft';
import { useSpin } from '../../hooks/useSpin';
import DraftPanel from './DraftPanel';
import Pitch from './Pitch';

export default function DraftScreen({ state, dispatch }) {
  const { spin, ticker } = useSpin(state, dispatch);
  const rootRef = useRef(null);
  const count = pickCount(state.picks);

  // Keep keyboard focus on the next sensible control as the draft moves along.
  useEffect(() => {
    if (state.spinning) return;
    const target = state.selected ? '.slot.avail' : state.spin ? '.cand:not(:disabled)' : '#spin-btn';
    rootRef.current?.querySelector(target)?.focus();
  }, [state.selected, state.spin, state.spinning, count]);

  return (
    <div className="draft" ref={rootRef}>
      <Pitch
        picks={state.picks}
        selected={state.selected}
        blind={state.mode === 'blind'}
        onPlace={(slotId) => dispatch({ type: 'place', slotId })}
      />
      <DraftPanel
        state={state}
        ticker={ticker}
        rerolls={rerollOptions(CLUBS, state)}
        onSpin={spin}
        onSelect={(player) => dispatch({ type: 'select', player })}
        onCancel={() => dispatch({ type: 'cancel' })}
      />
    </div>
  );
}
