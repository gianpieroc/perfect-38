const key = (mode) => `perfect38-best-${mode}`;

/** Best season for a mode, or null. Storage can be blocked, so every access is guarded. */
export function loadBest(mode) {
  try {
    const raw = localStorage.getItem(key(mode));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Keep the record with more wins, then more draws. */
export function saveBest(mode, { won, drawn, lost }) {
  try {
    const best = loadBest(mode);
    if (!best || won > best.won || (won === best.won && drawn > best.drawn)) {
      localStorage.setItem(key(mode), JSON.stringify({ won, drawn, lost }));
    }
  } catch {
    /* ignore: best record is a convenience */
  }
}
