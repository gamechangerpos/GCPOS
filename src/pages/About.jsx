import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const About = () => {
  useSEO(
    'About — GameChanger POS',
    'Technology should solve problems, not create more of them. GameChanger POS builds practical digital systems designed around real business workflows.'
  );

  const steps = [
    {
      number: '01',
      title: 'Understand',
      label: 'The Discovery Process',
      text: 'We take the time to evaluate how your operations actually function. We observe the physical counters, inventory handoffs, staff roles, and where communication breaks down.'
    },
    {
      number: '02',
      title: 'Design',
      label: 'Intuitive Experience',
      text: 'We design the user interface specifically for the people using it every day. Zero unnecessary clutter, intuitive buttons, readable typography, and effortless touch controls.'
    },
    {
      number: '03',
      title: 'Build',
      label: 'Robust Engineering',
      text: 'We develop the system using proven, scalable web technologies. Clean code, sub-second latency, offline resiliency, and strict data validation.'
    },
    {
      number: '04',
      title: 'Refine',
      label: 'Testing & Iteration',
      text: 'Before going live, the system is tested against real scenarios — peak rush hours, multi-terminal stock collisions, power interruptions, and split-payment edge cases.'
    },
    {
      number: '05',
      title: 'Deliver',
      label: 'Seamless Launch',
      text: 'We deploy your software, ensure staff are completely confident, and remain directly available for continuous support as your business expands.'
    }
  ];

  const principles = [
    {
      title: 'Zero Bloat',
      description: 'We do not pad systems with hundreds of obscure toggles that confuse staff. We build exactly what makes your business faster.'
    },
    {
      title: 'Hardware Agnostic',
      description: 'Our software runs on modern touchscreens, iPad tablets, desktop registers, and mobile devices without requiring expensive proprietary lock-in.'
    },
    {
      title: 'Offline Resiliency',
      description: 'If your internet service blinks during a Friday evening rush, your point of sale should continue recording sales and printing receipts without panicking.'
    },
    {
      title: 'Direct Engineering',
      description: 'You communicate directly with the engineers designing and building your system. No detached call centers or layers of bureaucratic management.'
    }
  ];

  useScrollReveal();

  return (
    <main style={{ paddingTop: '120px' }}>
      {/* Editorial Headline */}
      <section style={{ padding: '80px 0 60px' }}>
        <div className="container">
          <p className="section-label">PHILOSOPHY & PURPOSE</p>
          <h1
            className="rise is-in"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              maxWidth: '920px',
              marginBottom: '2.5rem'
            }}
          >
            <span className="mask"><span className="in">Technology should solve problems,</span></span>
            <span className="mask serif"><span className="in hero-line--accent">
              <span className="hl-wrap">
                not create more of them.
                <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                </svg>
              </span>
            </span></span>
          </h1>

          <p style={{ fontSize: '1.2rem', color: '#6B6B6B', lineHeight: 1.8, maxWidth: '680px', fontWeight: 300 }}>
            GameChanger POS was established on a simple realization: most commercial business software is bloated, confusing, and forces companies to change their habits to accommodate the software.
          </p>
        </div>
      </section>

      {/* Editorial Essay / Core Belief */}
      <section style={{ padding: '60px 0', borderTop: '1px solid rgba(26,26,26,0.06)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <p className="section-label">THE FOUNDATION</p>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
                We believe software should fit around a business — not the other way around.
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '0.95rem', color: '#4A4A4A', lineHeight: 1.8, fontWeight: 300 }}>
              <p>
                When a business owner buys commercial software off the shelf, they usually discover that 70% of the features are completely irrelevant to their trade, while the three features they urgently need either do not exist or require clunky workarounds.
              </p>
              <p>
                Staff get frustrated, inventory counts drift out of sync, customers wait in longer queues, and end-of-day bookkeeping becomes an exhausting manual spreadsheet exercise.
              </p>
              <p>
                We build practical, reliable digital systems that bring order to daily operations. Whether you are running a retail counter, managing kitchen tickets in a busy dining room, operating an online storefront, or coordinating internal company workflows, our software does the job with quiet confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Approach */}
      <section style={{ padding: '100px 0', background: '#F2F1EF' }}>
        <div className="container">
          <p className="section-label">OUR METHOD</p>
          <h2 className="section-title" style={{ marginBottom: '3.5rem' }}>
            How we take an idea from problem to production.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
            {steps.map((step) => (
              <div
                key={step.number}
                style={{
                  background: '#FAFAF8',
                  padding: '24px 20px',
                  borderRadius: '8px',
                  border: '1px solid rgba(26,26,26,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#7A2D3A', letterSpacing: '0.05em', display: 'block', marginBottom: '12px' }}>
                    {step.number}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '4px' }}>{step.title}</h3>
                  <span style={{ fontSize: '0.65rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '12px' }}>
                    {step.label}
                  </span>
                  <p style={{ fontSize: '0.78rem', color: '#6B6B6B', lineHeight: 1.6, fontWeight: 300 }}>
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <p className="section-label">STANDARDS</p>
          <h2 className="section-title" style={{ marginBottom: '3rem' }}>
            Practical engineering principles.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
            {principles.map((pr, idx) => (
              <div
                key={idx}
                style={{
                  padding: '30px',
                  borderRadius: '8px',
                  border: '1px solid rgba(26,26,26,0.08)',
                  background: '#FAFAF8'
                }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '10px' }}>{pr.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#6B6B6B', lineHeight: 1.7, fontWeight: 300 }}>
                  {pr.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="final-cta" style={{ padding: '80px 0 120px', background: '#F2F1EF' }}>
        <div className="container">
          <h2 className="final-cta-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginBottom: '2rem' }}>
            Ready to upgrade the software running your business?
          </h2>
          <div className="final-cta-actions">
            <Link to="/start-a-project" className="btn btn--primary btn--large">
              START A PROJECT
              <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/work" className="btn btn--secondary">
              VIEW OUR WORK
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
