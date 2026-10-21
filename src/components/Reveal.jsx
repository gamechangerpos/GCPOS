import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal.
 *
 * All hidden "before" states live in motion.css and only apply when
 * <html> has the `motion-ok` class (set in index.html when the visitor has NOT
 * asked for reduced motion). Without it, content is simply visible, so
 * reduced-motion users, crawlers and print always get the full page.
 *
 * Variants
 *  - up / fade / scale : the element itself fades + moves in
 *  - lines             : children wrapped in .line-mask > .line-in rise out of a mask
 *  - stagger           : direct children animate in one after another
 *                        (give each child style={{ '--ci': index }})
 */

const canObserve = typeof window !== 'undefined' && 'IntersectionObserver' in window;

let sharedObserver = null;
const callbacks = new WeakMap();

const getObserver = () => {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cb = callbacks.get(entry.target);
          sharedObserver.unobserve(entry.target);
          callbacks.delete(entry.target);
          if (cb) cb();
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
  }
  return sharedObserver;
};

/** Calls `cb` once when `el` first scrolls into view. Returns a cleanup function. */
export const observeOnce = (el, cb) => {
  if (!canObserve) {
    cb();
    return () => {};
  }
  const observer = getObserver();
  callbacks.set(el, cb);
  observer.observe(el);
  return () => {
    observer.unobserve(el);
    callbacks.delete(el);
  };
};

const SELF_VARIANTS = ['up', 'fade', 'scale'];

export const Reveal = ({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return observeOnce(el, () => setShown(true));
  }, []);

  const classes = [
    'reveal',
    `reveal--${variant}`,
    SELF_VARIANTS.includes(variant) ? 'reveal--self' : '',
    shown ? 'is-in' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} style={{ '--rd': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
};

/** Convenience: one headline line that rises out of a mask (use inside Reveal variant="lines"). */
export const Line = ({ index = 0, children }) => (
  <span className="line-mask">
    <span className="line-in" style={{ '--li': index }}>
      {children}
    </span>
  </span>
);
