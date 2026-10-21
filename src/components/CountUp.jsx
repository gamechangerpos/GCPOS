import React, { useEffect, useRef, useState } from 'react';
import { observeOnce } from './Reveal';
import { useIntroDone } from '../hooks/useIntroDone';

const motionAllowed = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('motion-ok');

const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

const formatNumber = (value, decimals) =>
  new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);

/**
 * Number that counts up from zero.
 *  - on="view"  : starts when it scrolls into view
 *  - on="intro" : starts when the opening sequence has finished
 * Screen readers always get the final value; the animated digits are hidden from them.
 * When motion is not allowed it just renders the final value.
 */
export const CountUp = ({
  to,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1600,
  delay = 0,
  on = 'view'
}) => {
  const rootRef = useRef(null);
  const animate = motionAllowed();
  const final = `${prefix}${formatNumber(to, decimals)}${suffix}`;
  const [text, setText] = useState(animate ? `${prefix}${formatNumber(0, decimals)}${suffix}` : final);
  const introDone = useIntroDone();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!animate || on !== 'view' || !rootRef.current) return undefined;
    return observeOnce(rootRef.current, () => setInView(true));
  }, [animate, on]);

  const ready = on === 'intro' ? introDone : inView;

  useEffect(() => {
    if (!animate) {
      setText(final);
      return undefined;
    }
    if (!ready) return undefined;

    let rafId = 0;
    const startTimer = setTimeout(() => {
      const startedAt = performance.now();
      const tick = (now) => {
        const t = Math.min((now - startedAt) / duration, 1);
        setText(`${prefix}${formatNumber(to * easeOutExpo(t), decimals)}${suffix}`);
        if (t < 1) rafId = requestAnimationFrame(tick);
        else setText(final);
      };
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
    };
  }, [animate, ready, to, prefix, suffix, decimals, duration, delay, final]);

  return (
    <span ref={rootRef} className="count-up">
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{final}</span>
    </span>
  );
};
