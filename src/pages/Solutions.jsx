import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { solutions } from '../data/solutions';
import { POSDemo } from '../components/POSDemo';
import { BassuDemo } from '../components/BassuDemo';
import { UniteDemo } from '../components/UniteDemo';
import { WebsiteShowcase } from '../components/WebsiteShowcase';

export const Solutions = () => {
  useSEO(
    'Solutions — GameChanger POS',
    'Explore our software solutions: Point-of-sale systems, restaurant management, custom business portals, e-commerce, and automated operational pipelines.'
  );

  const [activeInteractiveKey, setActiveInteractiveKey] = useState('pos');

  useScrollReveal([activeInteractiveKey]);

  const interactiveOptions = [
    { key: 'pos', label: 'Retail & Multi-Location POS', category: 'Point of Sale' },
    { key: 'restaurant', label: 'Restaurant & Dining Operations', category: 'Hospitality' },
    { key: 'ecommerce', label: 'Direct-to-Consumer Commerce', category: 'E-Commerce' },
    { key: 'websites', label: 'Digital Brand Flagships', category: 'Websites' },
    { key: 'custom', label: 'Proprietary Software Systems', category: 'Custom Engineering' }
  ];

  return (
    <main style={{ paddingTop: '120px' }}>
      {/* Header */}
      <section style={{ padding: '60px 0 40px' }}>
        <div className="container">
          <p className="section-label">SOLUTIONS & SERVICES</p>
          <h1 className="section-title rise is-in" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            <span className="mask"><span className="in">Technology built</span></span>
            <span className="mask serif"><span className="in hero-line--accent">
              <span className="hl-wrap">
                around your business.
                <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                </svg>
              </span>
            </span></span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#6B6B6B', maxWidth: '640px', lineHeight: 1.7, fontWeight: 300 }}>
            Every business has an established pulse. Rather than forcing your team into generic commercial templates, we engineer systems that fit your exact daily operations.
          </p>
        </div>
      </section>

      {/* Interactive System Switcher Showcase */}
      <section style={{ padding: '40px 0 90px', background: '#F2F1EF' }}>
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.65rem', color: '#7A2D3A', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
              LIVE INTERACTIVE DEMONSTRATION
            </span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 300, margin: 0 }}>
              Select an industry domain to preview the interface.
            </h2>
          </div>

          {/* Interactive Domain Switcher */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {interactiveOptions.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setActiveInteractiveKey(opt.key)}
                type="button"
                style={{
                  padding: '12px 20px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  border: '1px solid',
                  borderColor: activeInteractiveKey === opt.key ? '#1A1A1A' : 'rgba(26,26,26,0.12)',
                  background: activeInteractiveKey === opt.key ? '#1A1A1A' : '#FAFAF8',
                  color: activeInteractiveKey === opt.key ? '#FAFAF8' : '#1A1A1A',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Preview Container */}
          <div className="project-screen" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.08)' }}>
            {activeInteractiveKey === 'pos' && <POSDemo interactive={true} />}
            {activeInteractiveKey === 'restaurant' && <BassuDemo autoAnimate={true} />}
            {activeInteractiveKey === 'ecommerce' && <UniteDemo />}
            {activeInteractiveKey === 'websites' && (
              <div style={{ padding: '30px' }}>
                <WebsiteShowcase />
              </div>
            )}
            {activeInteractiveKey === 'custom' && (
              <div style={{ padding: '40px', background: '#FAFAF8' }}>
                <div style={{ marginBottom: '20px' }}>
                  <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 600, letterSpacing: '0.1em' }}>
                    PROPRIETARY OPERATIONAL PORTAL
                  </span>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 400, marginTop: '4px' }}>
                    Custom Client Intake & Multi-Stage Approval Engine
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                  <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid rgba(26,26,26,0.08)' }}>
                    <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>1. Document Ingestion</strong>
                    <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>Client files automatically encrypted, categorized, and OCR indexed.</p>
                  </div>
                  <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid rgba(26,26,26,0.08)' }}>
                    <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>2. Role Verification</strong>
                    <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>Staff checklists ensure zero non-compliant approvals slip through.</p>
                  </div>
                  <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid rgba(26,26,26,0.08)' }}>
                    <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>3. Real-Time Telemetry</strong>
                    <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>Management views exact throughput times and team queue sizes.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Solutions Detailed Breakdown */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <p className="section-label">ENGINEERING CAPABILITIES</p>
          <h2 className="section-title" style={{ marginBottom: '3.5rem' }}>
            Full-spectrum software & digital systems.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
            {solutions.map((sol, index) => (
              <div
                key={sol.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 2fr',
                  gap: '40px',
                  paddingBottom: '50px',
                  borderBottom: '1px solid rgba(26,26,26,0.08)'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.65rem', color: '#7A2D3A', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                    0{index + 1} • {sol.category}
                  </span>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '12px', letterSpacing: '-0.02em' }}>
                    {sol.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#6B6B6B', lineHeight: 1.7, fontWeight: 300 }}>
                    {sol.description}
                  </p>

                  <div style={{ marginTop: '20px' }}>
                    <span style={{ fontSize: '0.65rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '6px' }}>
                      Recommended For
                    </span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {sol.idealFor.map((item, i) => (
                        <span key={i} style={{ fontSize: '0.7rem', padding: '3px 8px', background: '#F2F1EF', borderRadius: '4px', color: '#1A1A1A' }}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.7rem', color: '#1A1A1A', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>
                    Core Architecture Capabilities
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {sol.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <span style={{ color: '#7A2D3A', fontWeight: 700, fontSize: '0.75rem', lineHeight: '1.4' }}>✓</span>
                        <span style={{ fontSize: '0.8rem', color: '#4A4A4A', lineHeight: 1.5 }}>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '24px' }}>
                    <Link
                      to="/start-a-project"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#7A2D3A',
                        textDecoration: 'none',
                        letterSpacing: '0.05em'
                      }}
                    >
                      <span>Inquire about {sol.shortTitle}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="final-cta" style={{ padding: '80px 0 120px', background: '#F2F1EF' }}>
        <div className="container">
          <p className="section-label">UNSURE WHICH SOLUTION BEST FITS?</p>
          <h2 className="final-cta-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginBottom: '2rem' }}>
            We'll evaluate your process and advise you.
          </h2>
          <div className="final-cta-actions">
            <Link to="/start-a-project" className="btn btn--primary btn--large">
              START A PROJECT
              <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
