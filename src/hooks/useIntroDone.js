import { useEffect, useState } from 'react';

/**
 * True once the opening sequence has finished (or was skipped).
 * Used to start things like number count-ups at the right moment.
 *
 * The <html data-intro="playing|done"> attribute is set by the inline script in
 * index.html and advanced by <Intro />.
 */
const isDone = () =>
  typeof document === 'undefined' ||
  document.documentElement.getAttribute('data-intro') !== 'playing';

export const useIntroDone = () => {
  const [done, setDone] = useState(isDone);

  useEffect(() => {
    if (isDone()) {
      setDone(true);
      return undefined;
    }
    const onDone = () => setDone(true);
    window.addEventListener('gc:intro-done', onDone);
    return () => window.removeEventListener('gc:intro-done', onDone);
  }, []);

  return done;
};
