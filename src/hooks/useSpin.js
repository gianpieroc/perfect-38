import { useCallback, useEffect, useRef, useState } from 'react';
import { CLUBS } from '../data/clubs';
import { availableCombos, nextSpin } from '../game/draft';
import { useReducedMotion } from './useReducedMotion';

const TICKS = 11;
const TICK_MS = 70;

/**
 * Runs a spin: picks the result, flickers through clubs while it "spins", then
 * dispatches the result. Returns `spin(kind)` and the flickering `ticker`.
 */
export function useSpin(state, dispatch) {
  const reduced = useReducedMotion();
  const [ticker, setTicker] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const spin = useCallback(
    (kind) => {
      if (state.spinning) return;
      const next = nextSpin(CLUBS, state, kind);
      if (!next) return;
      const finish = () => {
        setTicker(null);
        dispatch({ type: 'spinDone', ...next, clubName: CLUBS[next.club].name });
      };
      dispatch({ type: 'spinStart', kind });
      if (reduced) {
        finish();
        return;
      }
      const pool = availableCombos(CLUBS, state.picks);
      let ticks = 0;
      clearInterval(timer.current);
      timer.current = setInterval(() => {
        ticks += 1;
        const flick = pool[Math.floor(Math.random() * pool.length)];
        setTicker({ club: CLUBS[flick.club].name, decade: flick.decade });
        if (ticks >= TICKS) {
          clearInterval(timer.current);
          finish();
        }
      }, TICK_MS);
    },
    [state, dispatch, reduced],
  );

  return { spin, ticker };
}
