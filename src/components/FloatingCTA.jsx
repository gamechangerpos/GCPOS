import React from 'react';
import { Link } from 'react-router-dom';

/**
 * FloatingCTA Component
 * Adapted from the reference website for seamless mobile conversions.
 * Stays hidden until the user scrolls past the primary hero buttons, then slides up smoothly.
 * Automatically conceals itself when reaching the final page CTA to prevent clutter.
 */
export const FloatingCTA = () => {
  return (
    <Link to="/start-a-project" className="btn float-cta" id="floatCta" aria-label="Start a project">
      <span>Start a Project</span>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
};
