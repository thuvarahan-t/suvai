import { useEffect, useState } from 'react';

export const SEARCH_DEBOUNCE_MS = 450;

export function useDebounce(value: string, delay = SEARCH_DEBOUNCE_MS) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), value ? delay : 0);
    return () => clearTimeout(timeout);
  }, [delay, value]);

  return value ? debounced : '';
}
