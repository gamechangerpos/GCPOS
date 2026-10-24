import React, { useState } from 'react';

/**
 * InteractiveStage Component
 * Extracted directly from the reference website's "Draft becomes Live" hero feature.
 * Features an interactive browser frame with:
 * - Live/Draft state toggle button
 * - Sweeping laser scanner line animation (sweepR / sweepL)
 * - Dynamic clip-path revealing live UI over wireframe draft
 * - Pulsing live indicator chip
 */
export const InteractiveStage = () => {
  const [isLive, setIsLive] = useState(true);
  const [animClass, setAnimClass] = useState('');

  const toggleState = () => {
    const nextState = !isLive;
    setIsLive(nextState);
    setAnimClass(nextState ? 'to-live' : 'to-draft');
  };

  return (
    <div className={`stage ${animClass}`} data-state={isLive ? 'live' : 'draft'}>
      <div className="stage-top">
        <span className="chip">
          <i className="dot"></i>
          <span>{isLive ? 'Live System' : 'Draft Wireframe'}</span>
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--slate)', fontWeight: 500 }}>
          Interactive Architecture
        </span>
      </div>

      <div className="win">
        <div className="win-bar">
          <i></i><i></i><i></i>
          <span className="url">terminal.gamechangerpos.online</span>
        </div>

        <div className="win-body">
          {/* Wireframe Draft Layer */}
          <div className="layer draft" aria-hidden={isLive}>
            <div className="wf-row">
              <span className="wf" style={{ width: '84px', height: '14px' }}></span>
              <div className="wf-row" style={{ gap: '6px' }}>
                <span className="wf" style={{ width: '32px', height: '10px' }}></span>
                <span className="wf" style={{ width: '32px', height: '10px' }}></span>
                <span className="wf" style={{ width: '32px', height: '10px' }}></span>
              </div>
            </div>
            <div className="wf-hero">
              <div className="wf-lines">
                <span className="wf" style={{ height: '22px', width: '92%' }}></span>
                <span className="wf" style={{ height: '22px', width: '64%' }}></span>
                <span className="wf" style={{ height: '10px', width: '80%', marginTop: '4px' }}></span>
                <span className="wf" style={{ height: '34px', width: '108px', marginTop: '6px' }}></span>
              </div>
              <div className="wf-art"></div>
            </div>
            <div className="wf-tiles">
              <span className="wf"></span>
              <span className="wf"></span>
              <span className="wf"></span>
            </div>
          </div>

          {/* Finished Live Layer */}
          <div className="layer live">
            <div className="lv-nav">
              <b>GameChanger POS</b>
              <span>
                <i>Terminal</i>
                <i>Inventory</i>
                <i>Analytics</i>
              </span>
            </div>
            <div className="lv-hero">
              <div>
                <h4>Fast transactions. Zero friction.</h4>
                <p>Designed around real counter rush hours.</p>
                <span className="lv-btn">Process Sale • $127.50</span>
              </div>
              <div className="lv-art"></div>
            </div>
            <div className="lv-tiles">
              <span>Point of Sale</span>
              <span>Kitchen Tickets</span>
              <span>Online Store</span>
            </div>
          </div>

          {/* Laser Scanner Bar */}
          <span className="scan" aria-hidden="true"></span>
        </div>
      </div>

      <div className="stage-actions">
        <button
          className="btn btn--secondary btn--sm"
          type="button"
          onClick={toggleState}
          aria-pressed={isLive}
        >
          {isLive ? '← See Draft Wireframe' : 'See it Go Live →'}
        </button>

        <div className="stage-note">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M6 10.3l2.5 2.5L14 7.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Automated Cloud Backups & Zero Downtime</span>
        </div>
      </div>
    </div>
  );
};
