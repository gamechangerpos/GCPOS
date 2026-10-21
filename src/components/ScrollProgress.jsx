import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Thin accent line at the top of the page that fills as you scroll, plus a
 * 0..1 `--hero-p` value on the hero used for a gentle scroll parallax.
 * Writes styles directly (no React state) so scrolling stays smooth.
 */
export const ScrollProgress = () => {
  const barRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    let rafId = 0;
    let heroEl = null;
    let lastProgress = -1;
    let lastHero = -1;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

      if (barRef.current && Math.abs(progress - lastProgress) > 0.001) {
        barRef.current.style.transform = `scaleX(${progress})`;
        lastProgress = progress;
      }

      if (!heroEl || !heroEl.isConnected) heroEl = document.querySelector('.hero');
      if (heroEl) {
        const p = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.9), 0), 1);
        if (Math.abs(p - lastHero) > 0.002) {
          heroEl.style.setProperty('--hero-p', p.toFixed(3));
          lastHero = p;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} className="scroll-progress-bar" />
    </div>
  );
};
