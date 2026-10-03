import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export const NotFound = () => {
  useSEO(
    'Page Not Found — GameChanger POS',
    'The requested page does not exist. Explore our point-of-sale systems, restaurant management software, and digital solutions.'
  );

  return (
    <main style={{ paddingTop: '160px', paddingBottom: '140px', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
        <p className="section-label" style={{ color: '#7A2D3A' }}>ERROR 404</p>
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4rem)',
            fontWeight: 300,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem'
          }}
        >
          This page doesn't exist.
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#6B6B6B', lineHeight: 1.7, marginBottom: '2.5rem', fontWeight: 300 }}>
          The route you requested could not be located, but there is plenty of technology and work to explore.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--primary">
            BACK HOME
          </Link>
          <Link to="/work" className="btn btn--secondary">
            VIEW OUR WORK
          </Link>
        </div>
      </div>
    </main>
  );
};
