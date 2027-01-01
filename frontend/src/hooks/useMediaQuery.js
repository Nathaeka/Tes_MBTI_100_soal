import { useState, useEffect } from 'react';

export default function useMediaQuery(query, disabled = false) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (disabled || typeof window === 'undefined' || !window.matchMedia) {
      setMatches(false);
      return undefined;
    }

    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query, disabled]);

  return matches;
}
