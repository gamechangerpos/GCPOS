import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../data/projects';
import { POSDemo } from '../components/POSDemo';
import { BassuDemo } from '../components/BassuDemo';
import { UniteDemo } from '../components/UniteDemo';
import { WebsiteShowcase } from '../components/WebsiteShowcase';

export const Work = () => {
  useSEO(
    'Work — GameChanger POS',
    'Explore our portfolio of custom point-of-sale systems, restaurant management software, high-conversion e-commerce stores, and bespoke business platforms.'
  );

  const [activeCategory, setActiveCategory] = useState('all');

  useScrollReveal([activeCategory]);

  const categories = [
    { id: 'all', label: 'All Systems' },
    { id: 'pos', label: 'Point of Sale' },
    { id: 'restaurant', label: 'Restaurant' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'websites', label: 'Websites' },
    { id: 'custom', label: 'Custom Software' }
  ];

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'pos') return p.id === 'gamechanger-pos';
    if (activeCategory === 'restaurant') return p.id === 'bassu';
    if (activeCategory === 'ecommerce') return p.id === 'unite';
    if (activeCategory === 'websites') return p.id === 'corporate-websites';
    if (activeCategory === 'custom') return p.id === 'custom-software';
    return true;
  });

  return (
    <main style={{ paddingTop: '120px' }}>
      {/* Header */}
      <section className="work-header" style={{ padding: '60px 0 40px' }}>
        <div className="container">
          <p className="section-label">SELECTED WORK & CASE STUDIES</p>
          <h1 className="section-title rise is-in" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            <span className="mask"><span className="in">Built, not just</span></span>
            <span className="mask serif"><span className="in hero-line--accent">
              <span className="hl-wrap">
                promised.
                <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                </svg>
              </span>
            </span></span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#6B6B6B', maxWidth: '640px', lineHeight: 1.7, fontWeight: 300 }}>
            A selection of digital products, business systems, and web platforms engineered by GameChanger POS. Real software built around the way companies operate.
          </p>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '2.5rem' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                type="button"
                style={{
                  padding: '8px 18px',
                  borderRadius: '20px',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  border: '1px solid',
                  borderColor: activeCategory === cat.id ? '#1A1A1A' : 'rgba(26,26,26,0.12)',
                  background: activeCategory === cat.id ? '#1A1A1A' : 'transparent',
                  color: activeCategory === cat.id ? '#FAFAF8' : '#1A1A1A',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="work-showcase" style={{ padding: '40px 0 100px' }}>
        {filteredProjects.map((project) => (
          <article key={project.id} className="project" style={{ padding: '70px 0', borderTop: '1px solid rgba(26,26,26,0.06)' }}>
            <div className="container">
              {/* Project Meta */}
              <div className="project-header">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h2 className="project-title">{project.title}</h2>
              <p className="project-desc">{project.description}</p>

              {/* Key Metrics Row */}
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
                {project.metrics.map((m, idx) => (
                  <div key={idx} style={{ padding: '10px 16px', background: '#F2F1EF', borderRadius: '6px' }}>
                    <span style={{ display: 'block', fontSize: '0.62rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {m.label}
                    </span>
                    <span style={{ fontSize: '1rem', fontWeight: 600, color: '#1A1A1A' }}>{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Interactive Screen Demonstration */}
            <div className="project-showcase">
              <div className="project-screen">
                {project.demoType === 'pos' && <POSDemo interactive={true} />}
                {project.demoType === 'bassu' && <BassuDemo autoAnimate={true} />}
                {project.demoType === 'unite' && <UniteDemo />}
                {project.demoType === 'websites' && (
                  <div style={{ padding: '30px' }}>
                    <WebsiteShowcase />
                  </div>
                )}
                {project.demoType === 'custom' && (
                  <div style={{ padding: '40px', background: '#FAFAF8' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid rgba(26,26,26,0.08)' }}>
                        <span style={{ fontSize: '0.68rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase' }}>
                          Workflow Engine
                        </span>
                        <h4 style={{ fontSize: '1rem', margin: '8px 0' }}>Multi-Stage Approvals</h4>
                        <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>
                          Custom document verification states designed for high-throughput compliance teams.
                        </p>
                      </div>
                      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid rgba(26,26,26,0.08)' }}>
                        <span style={{ fontSize: '0.68rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase' }}>
                          Data Pipeline
                        </span>
                        <h4 style={{ fontSize: '1rem', margin: '8px 0' }}>Automated Sync</h4>
                        <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>
                          Bi-directional webhook triggers connecting warehouse fulfillment with accounting ledgers.
                        </p>
                      </div>
                      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid rgba(26,26,26,0.08)' }}>
                        <span style={{ fontSize: '0.68rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase' }}>
                          Security Hub
                        </span>
                        <h4 style={{ fontSize: '1rem', margin: '8px 0' }}>Role Governance</h4>
                        <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>
                          Field-level redaction and audit logs tracking every modification with exact timestamps.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Bar */}
            <div className="container" style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {project.slug !== 'corporate-websites' && project.slug !== 'custom-software' ? (
                <Link to={`/projects/${project.slug}`} className="btn btn--primary">
                  READ CASE STUDY
                  <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              ) : null}

              <Link to="/start-a-project" className="btn btn--secondary">
                INQUIRE ABOUT SIMILAR SYSTEM
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* Conversion Banner */}
      <section className="final-cta" style={{ padding: '80px 0 120px', background: '#F2F1EF' }}>
        <div className="container">
          <p className="section-label">HAVE A SPECIFIC SYSTEM IN MIND?</p>
          <h2 className="final-cta-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginBottom: '2rem' }}>
            Let's design and build your software.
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
