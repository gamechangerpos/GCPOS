import { useEffect } from 'react';

/**
 * useScrollReveal Hook
 * Extracts and powers the high-performance scroll motion behaviors from the reference:
 * 1. IntersectionObserver for masked headline rise (.rise .mask .in) and element entrances.
 * 2. Continuous requestAnimationFrame scroll calculations for:
 *    - The Work fan card spread (--p)
 *    - The Process timeline fill line (--lp)
 *    - Process timeline step measurement (--end)
 *    - Floating mobile CTA visibility (.is-on)
 * 3. Graceful fallback for prefers-reduced-motion and touch devices.
 */
export const useScrollReveal = (dependencyArray = []) => {
  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Observe rise & scroll reveal elements
    const riseTargets = document.querySelectorAll('.rise, .reveal-on-scroll, .fan-section, .stroke-reveal');

    if (isReducedMotion) {
      riseTargets.forEach((el) => el.classList.add('is-in'));
    } else if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.18,
          rootMargin: '0px 0px -6% 0px'
        }
      );

      riseTargets.forEach((target) => observer.observe(target));

      // Cleanup
      return () => {
        observer.disconnect();
      };
    } else {
      riseTargets.forEach((el) => el.classList.add('is-in'));
    }
  }, dependencyArray);

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let queued = false;

    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
    const smooth = (t) => t * t * (3 - 2 * t);

    const onFrame = () => {
      queued = false;
      const vh = window.innerHeight;

      // Work fan calculation
      const fan = document.getElementById('fan') || document.querySelector('.fan');
      if (fan && !isReducedMotion) {
        const fr = fan.getBoundingClientRect();
        // Maps progress between entering bottom and mid screen
        const p = smooth(clamp((vh * 0.92 - fr.top) / (vh * 0.65), 0, 1));
        fan.style.setProperty('--p', p.toFixed(3));
      }

      // Process steps timeline line calculation
      const steps = document.getElementById('processTimeline') || document.querySelector('.process-timeline');
      if (steps && !isReducedMotion) {
        const sr = steps.getBoundingClientRect();
        const lp = clamp((vh * 0.65 - sr.top) / (sr.height || 1), 0, 1);
        steps.style.setProperty('--lp', lp.toFixed(3));
      }

      // Mobile floating CTA trigger
      const floatCta = document.getElementById('floatCta') || document.querySelector('.float-cta');
      const heroCtas = document.querySelector('.hero-ctas');
      const ctaSection = document.getElementById('cta') || document.querySelector('.final-cta');

      if (floatCta && heroCtas) {
        const heroRect = heroCtas.getBoundingClientRect();
        const ctaRect = ctaSection ? ctaSection.getBoundingClientRect() : null;
        const pastHero = heroRect.bottom < 0;
        const beforeFooter = ctaRect ? ctaRect.top > vh * 0.8 : true;

        if (pastHero && beforeFooter) {
          floatCta.classList.add('is-on');
        } else {
          floatCta.classList.remove('is-on');
        }
      }
    };

    const queueFrame = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(onFrame);
      }
    };

    // Process line dynamic distance measurement between first and last step
    const measureSteps = () => {
      const steps = document.getElementById('processTimeline') || document.querySelector('.process-timeline');
      if (steps) {
        const badges = steps.querySelectorAll('.step-badge-n');
        if (badges.length > 1) {
          const topBadge = badges[0].getBoundingClientRect();
          const bottomBadge = badges[badges.length - 1].getBoundingClientRect();
          const distance = bottomBadge.top - topBadge.top;
          steps.style.setProperty('--end', `${distance}px`);
        }
      }
    };

    window.addEventListener('scroll', queueFrame, { passive: true });
    window.addEventListener('resize', queueFrame, { passive: true });
    window.addEventListener('resize', measureSteps, { passive: true });

    measureSteps();
    queueFrame();

    const timer = setTimeout(measureSteps, 250);

    return () => {
      window.removeEventListener('scroll', queueFrame);
      window.removeEventListener('resize', queueFrame);
      window.removeEventListener('resize', measureSteps);
      clearTimeout(timer);
    };
  }, dependencyArray);
};
