import React, { useEffect, useRef, useState } from 'react';

/**
 * Opening sequence: a dark curtain with the wordmark and a 000 → 100 meter that
 * lifts away to reveal the hero. It plays once per browser session, only on the
 * home page, never for visitors who prefer reduced motion, and can be skipped
 * with a click, tap, key press or scroll.
 *
 * Coordination with the rest of the page happens through attributes on <html>
 * (see the inline script in index.html):
 *   data-intro="playing|done"  hero / nav / counters wait for "done"
 *   data-intro-overlay         present only while this curtain should be shown
 */

const SEEN_KEY = 'gc-intro-seen';
const METER_START = 250; // ms before the meter starts filling
const METER_DURATION = 1500;
const LEAVE_AT = 1900; // ms until the curtain starts lifting
const LEAVE_DURATION = 1000; // keep in sync with .intro transition in motion.css
const HERO_LEAD = 250; // hero starts animating this long after the curtain starts lifting

const root = () => document.documentElement;

const setPhase = (value) => {
  root().setAttribute('data-intro', value);
  if (value === 'done') window.dispatchEvent(new Event('gc:intro-done'));
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch (e) {
    /* storage unavailable (private mode etc.) – intro may replay, which is fine */
  }
};

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const renderChars = (text, offset) =>
  text.split('').map((char, i) => (
    <span key={`${text}-${i}`} className="intro-char" style={{ '--i': offset + i }}>
      {char}
    </span>
  ));

export const Intro = () => {
  const [stage, setStage] = useState(() =>
    typeof document !== 'undefined' && root().hasAttribute('data-intro-overlay') ? 'run' : 'off'
  );
  const countRef = useRef(null);
  const skipRef = useRef(null);

  useEffect(() => {
    const html = root();
    if (html.getAttribute('data-intro') !== 'playing') return undefined;

    // No curtain for this visit: just let the hero animate in right away.
    if (!html.hasAttribute('data-intro-overlay')) {
      const t = setTimeout(() => setPhase('done'), 80);
      return () => clearTimeout(t);
    }

    const timeouts = [];
    let rafId = 0;
    let left = false;
    const startedAt = performance.now();

    html.style.overflow = 'hidden'; // no scrolling behind the curtain

    const tick = (now) => {
      const p = Math.min(Math.max((now - startedAt - METER_START) / METER_DURATION, 0), 1);
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(easeInOutCubic(p) * 100)).padStart(3, '0');
      }
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const leave = () => {
      if (left) return;
      left = true;
      markSeen();
      if (countRef.current) countRef.current.textContent = '100';
      html.removeAttribute('data-intro-overlay');
      setStage('leave');
      timeouts.push(setTimeout(() => setPhase('done'), HERO_LEAD));
      timeouts.push(
        setTimeout(() => {
          html.style.overflow = '';
          setStage('off');
        }, LEAVE_DURATION + 100)
      );
    };
    skipRef.current = leave;
    timeouts.push(setTimeout(leave, LEAVE_AT));

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') leave();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', leave, { passive: true });
    window.addEventListener('touchstart', leave, { passive: true });

    return () => {
      timeouts.forEach(clearTimeout);
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', leave);
      window.removeEventListener('touchstart', leave);
      html.style.overflow = '';
      skipRef.current = null;
    };
  }, []);

  if (stage === 'off') return null;

  return (
    <div
      className={`intro${stage === 'leave' ? ' is-leaving' : ''}`}
      aria-hidden="true"
      onClick={() => skipRef.current && skipRef.current()}
    >
      <div className="intro-inner">
        <div className="intro-mark">
          <span className="intro-word">{renderChars('GAMECHANGER', 0)}</span>
          <span className="intro-word intro-word--accent">{renderChars('POS', 11)}</span>
        </div>
        <div className="intro-meter">
          <span className="intro-meter-fill" />
        </div>
        <div className="intro-meta">
          <span>Software &amp; Digital Solutions</span>
          <span>
            <span ref={countRef}>000</span>%
          </span>
        </div>
      </div>
    </div>
  );
};
