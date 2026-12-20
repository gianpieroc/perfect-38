import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const STEP_MS = 55;

/** Reveals `total` matches one by one. `skip` shows them all. */
export function useSeasonReveal(total) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(reduced ? total : 0);

  useEffect(() => {
    if (shown >= total) return undefined;
    const id = setTimeout(() => setShown((n) => n + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [shown, total]);

  const skip = useCallback(() => setShown(total), [total]);
  return { shown, done: shown >= total, skip };
}
