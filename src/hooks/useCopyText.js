import { useCallback, useEffect, useRef, useState } from 'react';

/** Copy text to the clipboard; `failed` is true when the browser refuses, so the UI can show the text instead. */
export function useCopyText(text) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setFailed(true);
    }
  }, [text]);

  return { copy, copied, failed };
}
