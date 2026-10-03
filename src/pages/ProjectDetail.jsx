import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getProjectBySlug, projects } from '../data/projects';
import { POSDemo } from '../components/POSDemo';
import { BassuDemo } from '../components/BassuDemo';
import { UniteDemo } from '../components/UniteDemo';
import { WebsiteShowcase } from '../components/WebsiteShowcase';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  useSEO(
    `${project.title} — Case Study — GameChanger POS`,
    project.summary
  );

  // Find next project for seamless sequential discovery
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main style={{ paddingTop: '120px' }}>
      {/* Case Study Header */}
      <section style={{ padding: '60px 0 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
            <Link to="/work" style={{ fontSize: '0.72rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              ← All Projects
            </Link>
            <span style={{ color: '#ccc' }}>•</span>
            <span style={{ fontSize: '0.72rem', color: '#7A2D3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {project.category}
            </span>
          </div>

          <h1 className="project-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            {project.title}
          </h1>

          <p style={{ fontSize: '1.2rem', color: '#1A1A1A', maxWidth: '720px', lineHeight: 1.6, fontWeight: 300, marginBottom: '2.5rem' }}>
            {project.tagline}
          </p>

          {/* Highlights Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', borderTop: '1px solid rgba(26,26,26,0.08)', borderBottom: '1px solid rgba(26,26,26,0.08)', padding: '24px 0' }}>
            {project.metrics.map((metric, idx) => (
              <div key={idx}>
                <span style={{ display: 'block', fontSize: '0.65rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                  {metric.label}
                </span>
                <span style={{ fontSize: '1.3rem', fontWeight: 600, color: '#1A1A1A' }}>{metric.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section: Purpose & Challenge */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <p className="section-label">THE PROBLEM</p>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                Operational bottlenecks demand practical answers.
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#6B6B6B', lineHeight: 1.7, fontWeight: 300 }}>
                {project.problem}
              </p>
            </div>

            <div>
              <p className="section-label">THE SOLUTION</p>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                Architecture engineered around real business.
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#6B6B6B', lineHeight: 1.7, fontWeight: 300 }}>
                {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demonstration Stage */}
      <section style={{ padding: '40px 0 80px', background: '#F2F1EF' }}>
        <div className="container" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p className="section-label" style={{ marginBottom: '4px' }}>INTERACTIVE SYSTEM EXPLORER</p>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 300, margin: 0 }}>Experience the live interface</h3>
          </div>
          <span style={{ fontSize: '0.7rem', color: '#6B6B6B' }}>Test interactive tabs and workflows below</span>
        </div>

        <div className="project-showcase">
          <div className="project-screen">
            {project.demoType === 'pos' && <POSDemo interactive={true} />}
            {project.demoType === 'bassu' && <BassuDemo autoAnimate={true} />}
            {project.demoType === 'unite' && <UniteDemo />}
            {project.demoType === 'websites' && <WebsiteShowcase />}
          </div>
        </div>
      </section>

      {/* Key Feature Architecture */}
      <section style={{ padding: '90px 0' }}>
        <div className="container">
          <p className="section-label">CAPABILITIES & MODULES</p>
          <h2 className="section-title" style={{ marginBottom: '3rem' }}>
            Built with uncompromising attention to detail.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {project.features.map((feature, idx) => (
              <div
                key={idx}
                style={{
                  background: '#FAFAF8',
                  padding: '28px',
                  borderRadius: '10px',
                  border: '1px solid rgba(26,26,26,0.06)'
                }}
              >
                <span style={{ fontSize: '0.7rem', color: '#7A2D3A', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                  0{idx + 1}
                </span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>{feature.title}</h4>
                <p style={{ fontSize: '0.82rem', color: '#6B6B6B', lineHeight: 1.6, fontWeight: 300 }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Implementation Bar */}
      <section style={{ padding: '40px 0', borderTop: '1px solid rgba(26,26,26,0.06)', borderBottom: '1px solid rgba(26,26,26,0.06)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span style={{ fontSize: '0.7rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}>
              Technology Stack
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '4px',
                    background: '#F2F1EF',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: '#1A1A1A'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <Link to="/start-a-project" className="btn btn--primary">
              REQUEST A SIMILAR BUILD →
            </Link>
          </div>
        </div>
      </section>

      {/* Next Project Footer Link */}
      <section style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <p style={{ fontSize: '0.7rem', color: '#999', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Next Case Study
          </p>
          <Link
            to={`/projects/${nextProject.slug}`}
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 300,
              color: '#1A1A1A',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span>{nextProject.title}</span>
            <span style={{ color: '#7A2D3A' }}>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
};
