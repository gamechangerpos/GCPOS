import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InteractiveStage } from '../components/InteractiveStage';
import { WorkFanShowcase } from '../components/WorkFanShowcase';
import { POSDemo } from '../components/POSDemo';
import { BassuDemo } from '../components/BassuDemo';
import { UniteDemo } from '../components/UniteDemo';
import { WebsiteShowcase } from '../components/WebsiteShowcase';

export const Home = () => {
  useSEO(
    'GameChanger POS — Software That Moves Your Business Forward',
    'We build websites, software and business systems, then keep them running for you. Point of sale, restaurant management, online stores, and custom software development.'
  );

  useScrollReveal();

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title display rise is-in">
                <span className="mask">
                  <span className="in" style={{ '--d': '0.1s' }}>Websites and software</span>
                </span>
                <span className="mask serif">
                  <span className="in" style={{ '--d': '0.28s' }}>
                    that keep{' '}
                    <span className="hl-wrap">
                      working.
                      <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                        <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                      </svg>
                    </span>
                  </span>
                </span>
              </h1>

              <p className="hero-description">
                We build websites, software and business systems, then keep them running for you with zero operational downtime.
              </p>

              <div className="hero-ctas">
                <Link to="/start-a-project" className="btn btn--primary">
                  <span>Start a project</span>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link to="/work" className="btn btn--secondary">
                  See our work
                </Link>
              </div>
            </div>

            {/* Interactive Browser Window Stage */}
            <div className="hero-visual" id="heroVisual">
              <InteractiveStage />
            </div>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="hero-scroll-line"></div>
        </div>
      </section>

      {/* Services Section with Expanding Editorial Rows */}
      <section className="services" id="services" style={{ padding: '96px 0 108px' }}>
        <div className="container">
          <div className="sec-head rise" style={{ marginBottom: '52px' }}>
            <p className="section-label" style={{ marginBottom: '0.85rem' }}>CAPABILITIES & SERVICES</p>
            <h2 className="display" style={{ fontSize: 'clamp(2.4rem, 6.5vw, 4.2rem)', maxWidth: '17ch' }}>
              <span className="mask"><span className="in">One team for your website, software and systems.</span></span>
            </h2>
          </div>

          <div className="rows">
            <Link className="row" to="/solutions">
              <h3 className="display">Websites</h3>
              <p>Fast, clear websites and online stores that work effortlessly on every phone and convert visitors into loyal clients.</p>
              <ul>
                <li>Custom architecture & design</li>
                <li>High-conversion online stores</li>
                <li>Lightning-fast on mobile</li>
              </ul>
            </Link>

            <Link className="row" to="/solutions">
              <h3 className="display">Software</h3>
              <p>Custom applications, staff portals, and automated back-office workflows engineered around how your team really works.</p>
              <ul>
                <li>Web apps and staff portals</li>
                <li>Automation of repeat tasks</li>
                <li>Links to the tools you use</li>
              </ul>
            </Link>

            <Link className="row" to="/solutions">
              <h3 className="display">Business systems</h3>
              <p>Point of sale, live stock tracking, and dining room management systems that keep everything synchronized in one place.</p>
              <ul>
                <li>Sales, transactions and stock</li>
                <li>Customer profiles and reports</li>
                <li>Dining tables and kitchen tickets</li>
              </ul>
            </Link>

            <Link className="row" to="/solutions">
              <h3 className="display">Maintenance & support</h3>
              <p>We keep your website or system continuously updated, backed up, fast, secure, and operational 24/7/365.</p>
              <ul>
                <li>Security and software updates</li>
                <li>Automated daily cloud backups</li>
                <li>Rapid fixes and small changes</li>
              </ul>
            </Link>
          </div>
        </div>
      </section>

      {/* Work Section (Dark Ink Section with Fanning Cards) */}
      <section className="work on-dark" id="work">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '2.5rem' }}>
            <div className="sec-head rise">
              <p className="section-label" style={{ marginBottom: '0.75rem' }}>SELECTED WORK & SYSTEMS</p>
              <h2 className="display" style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', margin: 0 }}>
                <span className="mask"><span className="in">Systems and sites we’ve built.</span></span>
              </h2>
            </div>
            <Link to="/work" className="btn btn--secondary" style={{ padding: '12px 24px', fontSize: '0.85rem' }}>
              View all work →
            </Link>
          </div>

          {/* Interactive Scroll-Fanned Deck Showcase */}
          <WorkFanShowcase />
        </div>

        {/* Detailed Interactive Demonstrations */}
        <div className="container" style={{ marginTop: '72px' }}>
          {/* Project 01: GameChanger POS */}
          <div className="project project--pos" id="project-pos" style={{ padding: '60px 0' }}>
            <div className="project-header">
              <span className="project-number">01</span>
              <span className="project-category">POINT OF SALE / BUSINESS MANAGEMENT</span>
            </div>
            <h3 className="project-title display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>GameChanger POS</h3>
            <p className="project-desc">
              A practical business management platform designed to bring sales, products, inventory, customers and reporting into one unified screen.
            </p>
            <div className="project-showcase" style={{ margin: '30px 0' }}>
              <div className="project-screen project-screen--pos">
                <POSDemo interactive={true} />
              </div>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/projects/gamechanger-pos" className="btn btn--primary">
                <span>Explore case study</span>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Project 02: Bassu */}
          <div className="project project--bassu" id="project-bassu" style={{ padding: '60px 0', borderTop: '1px solid rgba(243, 242, 236, 0.12)' }}>
            <div className="project-header">
              <span className="project-number">02</span>
              <span className="project-category">RESTAURANT MANAGEMENT</span>
            </div>
            <h3 className="project-title display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>Bassu</h3>
            <p className="project-desc">
              A management system designed around restaurant operations — from order routing to kitchen workflow and dining room analytics.
            </p>
            <div className="project-showcase" style={{ margin: '30px 0' }}>
              <div className="project-screen project-screen--bassu">
                <BassuDemo autoAnimate={true} />
              </div>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/projects/bassu" className="btn btn--primary">
                <span>Explore case study</span>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Project 03: Unite */}
          <div className="project project--unite" id="project-unite" style={{ padding: '60px 0', borderTop: '1px solid rgba(243, 242, 236, 0.12)' }}>
            <div className="project-header">
              <span className="project-number">03</span>
              <span className="project-category">E-COMMERCE STORE</span>
            </div>
            <h3 className="project-title display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>Unite</h3>
            <p className="project-desc">
              A sophisticated online store experience — from product discovery to checkout, engineered to convert visitors into customers.
            </p>
            <div className="project-showcase" style={{ margin: '30px 0' }}>
              <div className="project-screen project-screen--unite">
                <UniteDemo />
              </div>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/projects/unite" className="btn btn--primary">
                <span>Explore case study</span>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Website Development Showcase Section */}
      <section className="websites" id="websites" style={{ padding: '100px 0' }}>
        <div className="container">
          <p className="section-label">DIGITAL EXPERIENCES</p>
          <h2 className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', marginBottom: '3rem' }}>
            We build digital experiences.
          </h2>
          <WebsiteShowcase />
        </div>
      </section>

      {/* Process Section with Connected Dynamic Timeline */}
      <section className="process" id="process" style={{ padding: '108px 0 64px' }}>
        <div className="container">
          <div className="process-layout-grid">
            <div className="process-sticky-head rise">
              <p className="section-label">HOW A PROJECT WORKS</p>
              <h2 className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}>
                <span className="mask"><span className="in">From problem to solution.</span></span>
              </h2>
              <p className="lead" style={{ fontSize: '1.1rem', color: 'var(--slate)', maxWidth: '34ch', lineHeight: 1.6, marginTop: '1.25rem' }}>
                Three steps, and you approve each one before we move on to production.
              </p>
            </div>

            <div className="process-timeline" id="processTimeline">
              <div className="process-step-item">
                <span className="step-badge-n">1</span>
                <h3 className="display">Tell us the problem.</h3>
                <p>
                  Explain what slows your business down. We listen first, inspect your existing workflow, then propose the simplest, most reliable fix.
                </p>
              </div>

              <div className="process-step-item">
                <span className="step-badge-n">2</span>
                <h3 className="display">We design and build it.</h3>
                <p>
                  You see live interactive progress as we build. Nothing goes live into your production operations without your explicit approval.
                </p>
              </div>

              <div className="process-step-item">
                <span className="step-badge-n">3</span>
                <h3 className="display">Launch, then look after it.</h3>
                <p>
                  We deploy your system seamlessly, train your staff on counter or kitchen operations, and stay on for ongoing updates and support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Long-Term Care Chamfered Panel */}
      <section className="support" id="support">
        <div className="container">
          <div className="support-panel">
            <div>
              <p className="section-label" style={{ color: 'var(--ice)', marginBottom: '0.75rem' }}>CONTINUOUS CARE</p>
              <h2 className="display">
                We don’t disappear after launch.
                <span className="serif">Websites and systems need care. We keep yours working.</span>
              </h2>
            </div>
            <div className="support-checks-col">
              <ul className="support-checks">
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Security and software updates</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Regular automated cloud backups</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Fixes whenever something breaks</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Small changes and continuous new features</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Help with hosting and domains</span>
                </li>
              </ul>
              <Link to="/start-a-project" className="btn btn--primary" style={{ marginTop: '28px', display: 'inline-flex' }}>
                <span>Ask about support</span>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Vibrant Cobalt CTA */}
      <section className="final-cta" id="cta">
        <div className="container">
          <h2 className="final-cta-title display rise">
            <span className="mask"><span className="in">Have a problem to solve?</span></span>
            <span className="mask serif">
              <span className="in">
                <span className="hl-wrap">
                  Tell us about it.
                  <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                  </svg>
                </span>
              </span>
            </span>
          </h2>

          <div className="final-cta-actions" style={{ marginTop: '36px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/start-a-project" className="btn btn--primary">
              <span>Start a project</span>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/work" className="btn btn--secondary">
              See our work
            </Link>
          </div>

          <p className="final-cta-domain">GameChangerPOS.online</p>
        </div>
      </section>
    </main>
  );
};
