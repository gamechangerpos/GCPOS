import React from 'react';
import { Link } from 'react-router-dom';

/**
 * WorkFanShowcase Component
 * Adapted from the reference website's signature scroll-fanned cards design.
 * On desktop: 3 system cards start angled/stacked and smoothly fan out and straighten as you scroll.
 * On tablet/mobile: Converts into a touch scroll-snap track with staggered reveal transitions.
 */
export const WorkFanShowcase = () => {
  return (
    <div className="work-fan-wrapper">
      <div className="fan" id="fan">
        {/* Card 1: GameChanger POS */}
        <article className="card card--pos" aria-label="GameChanger POS, Point of Sale System">
          <div className="screen">
            <div className="m-top">
              <span>Terminal 01 • Sales</span>
              <i className="m-status-dot"></i>
            </div>
            <div className="m-bars">
              <i style={{ '--h': '42%' }}></i>
              <i style={{ '--h': '68%' }}></i>
              <i style={{ '--h': '55%' }}></i>
              <i style={{ '--h': '82%' }}></i>
              <i style={{ '--h': '64%' }}></i>
              <i style={{ '--h': '90%' }}></i>
              <i style={{ '--h': '100%' }} className="m-bar-accent"></i>
            </div>
            <div className="m-list">
              <span></span>
              <span style={{ width: '82%' }}></span>
              <span style={{ width: '64%' }}></span>
            </div>
          </div>
          <div className="cap">
            <b>GameChanger POS</b>
            <span>Point of Sale & Operations</span>
          </div>
        </article>

        {/* Card 2: Bassu Restaurant Management */}
        <article className="card card--bassu" aria-label="Bassu, Restaurant Management System">
          <div className="screen">
            <div className="m-top">
              <span>Kitchen Expeditor</span>
              <i className="m-status-dot"></i>
            </div>
            <div className="m-tick">
              <span>Table 04 • Wagyu Burger</span>
              <em className="ok">Ready</em>
            </div>
            <div className="m-tick">
              <span>Table 02 • Truffle Fries</span>
              <em>Preparing</em>
            </div>
            <div className="m-tick">
              <span>Table 07 • Risotto Nero</span>
              <em className="new">New</em>
            </div>
          </div>
          <div className="cap">
            <b>Bassu</b>
            <span>Restaurant Management</span>
          </div>
        </article>

        {/* Card 3: Unite E-Commerce */}
        <article className="card card--unite" aria-label="Unite, E-Commerce Platform">
          <div className="screen">
            <div className="m-top">
              <span>Flagship Store</span>
              <i className="m-status-dot"></i>
            </div>
            <div className="m-shop">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="m-buy">Add to Bag • $127.50</div>
          </div>
          <div className="cap">
            <b>Unite</b>
            <span>High-Conversion Commerce</span>
          </div>
        </article>
      </div>

      <div className="fan-note">
        <p className="serif">
          Engineered for real-world pace, precision, and zero operational lag.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/work" className="btn btn--secondary btn--sm">
            View All Projects
          </Link>
          <Link to="/start-a-project" className="btn btn--primary btn--sm">
            Build Your System →
          </Link>
        </div>
      </div>
    </div>
  );
};
