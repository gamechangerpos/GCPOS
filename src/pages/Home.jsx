import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WorkFanShowcase } from '../components/WorkFanShowcase';
import { POSDemo } from '../components/POSDemo';
import { BassuDemo } from '../components/BassuDemo';
import { UniteDemo } from '../components/UniteDemo';
import { WebsiteShowcase } from '../components/WebsiteShowcase';

export const Home = () => {
  useSEO(
    'GameChanger POS — Software That Moves Your Business Forward',
    'We design and build point-of-sale systems, business management platforms, restaurant management, e-commerce stores, and custom software built around the way your business actually works.'
  );

  useScrollReveal();

  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Subtle hero mouse parallax
  const handleHeroMouseMove = (e) => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const { clientX, clientY, currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    setMouseOffset({
      x: (clientX - centerX) / (rect.width / 2),
      y: (clientY - centerY) / (rect.height / 2)
    });
  };

  const handleHeroMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <main>
      {/* Hero Section */}
      <section
        className="hero"
        id="hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-label">SOFTWARE & DIGITAL SOLUTIONS</p>
            <h1 className="hero-title rise is-in">
              <span className="mask"><span className="in" style={{ '--d': '0.12s' }}>Software that</span></span>
              <span className="mask"><span className="in" style={{ '--d': '0.26s' }}>moves your business</span></span>
              <span className="mask serif"><span className="in hero-line--accent" style={{ '--d': '0.42s' }}>
                <span className="hl-wrap">
                  forward.
                  <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                  </svg>
                </span>
              </span></span>
            </h1>
            <p className="hero-description">
              We design and build point-of-sale systems, business management platforms, e-commerce stores, websites, and custom digital solutions — technology built around the way your business actually works.
            </p>
            <div className="hero-ctas">
              <Link to="/start-a-project" className="btn btn--primary">
                START A PROJECT
                <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/work" className="btn btn--secondary">
                EXPLORE OUR WORK
              </Link>
            </div>
          </div>

          <div className="hero-visual" id="heroVisual">
            <div className="hero-ui">
              {/* Back Depth Layer: Visual Revenue Chart */}
              <div
                className="hero-ui-layer hero-ui-layer--back"
                style={{
                  transform: `translate3d(${mouseOffset.x * 12}px, ${mouseOffset.y * 12}px, 0)`
                }}
              >
                <div className="ui-chart">
                  <div className="ui-chart-title">Revenue Velocity</div>
                  <div className="ui-chart-bars">
                    <div className="ui-bar" style={{ '--h': '45%' }}></div>
                    <div className="ui-bar" style={{ '--h': '72%' }}></div>
                    <div className="ui-bar" style={{ '--h': '58%' }}></div>
                    <div className="ui-bar" style={{ '--h': '85%' }}></div>
                    <div className="ui-bar" style={{ '--h': '65%' }}></div>
                    <div className="ui-bar" style={{ '--h': '90%' }}></div>
                    <div className="ui-bar ui-bar--accent" style={{ '--h': '96%' }}></div>
                  </div>
                </div>
              </div>

              {/* Main Depth Layer: Interactive POS Dashboard Panel */}
              <div
                className="hero-ui-layer hero-ui-layer--main"
                style={{
                  transform: `translate3d(${mouseOffset.x * 24}px, ${mouseOffset.y * 24}px, 0)`
                }}
              >
                <div className="ui-panel">
                  <div className="ui-scan-line" aria-hidden="true"></div>
                  <div className="ui-panel-header">
                    <span className="ui-dot ui-dot--red"></span>
                    <span className="ui-dot ui-dot--yellow"></span>
                    <span className="ui-dot ui-dot--green"></span>
                    <span className="ui-panel-title">GameChanger POS — Terminal 01</span>
                    <div className="ui-panel-chip">
                      <span className="ui-panel-chip-dot"></span>
                      <span>Live Terminal</span>
                    </div>
                  </div>
                  <div className="ui-panel-body">
                    <div className="ui-stat">
                      <div className="ui-stat-label">Today's Sales</div>
                      <div className="ui-stat-value">$4,285.00</div>
                      <div className="ui-stat-change ui-stat-change--up">+12.5%</div>
                    </div>
                    <div className="ui-stat">
                      <div className="ui-stat-label">Orders Processed</div>
                      <div className="ui-stat-value">142</div>
                      <div className="ui-stat-change ui-stat-change--up">+8.3%</div>
                    </div>
                    <div className="ui-stat">
                      <div className="ui-stat-label">Catalog Products</div>
                      <div className="ui-stat-value">1,847 SKUs</div>
                    </div>
                    <div className="ui-divider"></div>
                    <div className="ui-list">
                      <div className="ui-list-item">
                        <span className="ui-list-dot"></span>
                        <span className="ui-list-text">Wireless Noise-Canceling Headphones</span>
                        <span className="ui-list-price">$127.50</span>
                      </div>
                      <div className="ui-list-item">
                        <span className="ui-list-dot"></span>
                        <span className="ui-list-text">USB-C Hub Pro Multiport</span>
                        <span className="ui-list-price">$45.00</span>
                      </div>
                      <div className="ui-list-item">
                        <span className="ui-list-dot"></span>
                        <span className="ui-list-text">Silicone Smart Watch Band</span>
                        <span className="ui-list-price">$24.99</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Front Floating Notification Layer */}
              <div
                className="hero-ui-layer hero-ui-layer--front"
                style={{
                  transform: `translate3d(${mouseOffset.x * 38}px, ${mouseOffset.y * 38}px, 0)`
                }}
              >
                <div className="ui-notification">
                  <div className="ui-notification-icon">✓</div>
                  <div className="ui-notification-text">
                    <strong>New sale completed</strong>
                    <span>Order #1847 — $127.50 Settled</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="hero-scroll-line"></div>
        </div>
      </section>

      {/* Brand Statement Section */}
      <section className="brand-statement" id="brand">
        <div className="container">
          <p className="brand-label">BUILT FOR REAL BUSINESS</p>
          <h2 className="brand-title rise">
            <span className="mask"><span className="in" style={{ '--d': '0.1s' }}>Your business is unique.</span></span>
            <span className="mask serif"><span className="in hero-line--accent" style={{ '--d': '0.25s' }}>Your software should be too.</span></span>
          </h2>
        </div>
      </section>

      {/* Solutions Overview Section */}
      <section className="solutions" id="solutions">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '3rem' }}>
            <div>
              <p className="section-label" style={{ marginBottom: '0.75rem' }}>WHAT WE BUILD</p>
              <h2 className="section-title" style={{ margin: 0 }}>Products that do the work.</h2>
            </div>
            <Link to="/solutions" className="btn btn--secondary" style={{ padding: '10px 24px', fontSize: '0.68rem' }}>
              EXPLORE ALL SOLUTIONS →
            </Link>
          </div>

          <div className="solutions-grid">
            <div className="solution-card">
              <div className="solution-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="8" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M4 14h24" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="8" cy="11" r="1" fill="currentColor" />
                  <circle cx="12" cy="11" r="1" fill="currentColor" />
                </svg>
              </div>
              <h3 className="solution-title">Point of Sale</h3>
              <p className="solution-desc">
                High-speed POS systems built to unify transactions, inventory control, customers, and financial reporting in one screen.
              </p>
            </div>

            <div className="solution-card">
              <div className="solution-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="4" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 10h12M10 14h8M10 18h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="solution-title">Business Management</h3>
              <p className="solution-desc">
                Centralized portals that orchestrate every dimension of your company — operations, staff, records, and margins.
              </p>
            </div>

            <div className="solution-card">
              <div className="solution-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M8 26V12l8-6 8 6v14H8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M14 26v-6h4v6" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="16" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <h3 className="solution-title">Restaurant Management</h3>
              <p className="solution-desc">
                Purpose-built hospitality software designed around tables, waitstaff tickets, kitchen workflow, and bill settlement.
              </p>
            </div>

            <div className="solution-card">
              <div className="solution-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="12" cy="22" r="2" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="22" cy="22" r="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6 8h3l3 12h12l2-8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="solution-title">E-Commerce</h3>
              <p className="solution-desc">
                Minimalist, high-conversion online stores designed to convert — instant variant validation, bag drawers, and checkout.
              </p>
            </div>

            <div className="solution-card">
              <div className="solution-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="6" width="24" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M4 12h24" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="8" cy="9" r="1" fill="currentColor" />
                  <circle cx="12" cy="9" r="1" fill="currentColor" />
                  <circle cx="16" cy="9" r="1" fill="currentColor" />
                </svg>
              </div>
              <h3 className="solution-title">Websites</h3>
              <p className="solution-desc">
                Commanding digital flagships and corporate websites that present your business with prestige, clarity, and speed.
              </p>
            </div>

            <div className="solution-card">
              <div className="solution-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M10 8l-6 8 6 8M22 8l6 8-6 8M18 6l-4 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="solution-title">Custom Software</h3>
              <p className="solution-desc">
                When standard tools fail your operational requirements, we design and engineer software built around your exact workflow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects Showcase */}
      <section className="work" id="work">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '2rem' }}>
            <div>
              <p className="section-label" style={{ marginBottom: '0.75rem' }}>SELECTED PROJECTS</p>
              <h2 className="section-title rise" style={{ margin: 0 }}>
                <span className="mask"><span className="in">Work that speaks for itself.</span></span>
              </h2>
            </div>
            <Link to="/work" className="btn btn--secondary" style={{ padding: '10px 24px', fontSize: '0.68rem' }}>
              VIEW ALL WORK →
            </Link>
          </div>

          {/* Signature Fanned Cards Showcase */}
          <WorkFanShowcase />
        </div>

        {/* Project 01: GameChanger POS */}
        <div className="project project--pos" id="project-pos">
          <div className="container">
            <div className="project-header">
              <span className="project-number">01</span>
              <span className="project-category">POINT OF SALE / BUSINESS MANAGEMENT</span>
            </div>
            <h3 className="project-title">GameChanger POS</h3>
            <p className="project-desc">
              A practical business management platform designed to bring sales, products, inventory, customers and reporting into one unified system.
            </p>
          </div>
          <div className="project-showcase">
            <div className="project-screen project-screen--pos">
              <POSDemo interactive={true} />
            </div>
          </div>
          <div className="container" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/projects/gamechanger-pos" className="btn btn--primary">
              EXPLORE CASE STUDY
              <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Project 02: Bassu */}
        <div className="project project--bassu" id="project-bassu" style={{ marginTop: '60px' }}>
          <div className="container">
            <div className="project-header">
              <span className="project-number">02</span>
              <span className="project-category">RESTAURANT MANAGEMENT</span>
            </div>
            <h3 className="project-title">Bassu</h3>
            <p className="project-desc">
              A management system designed around restaurant operations — from order routing to kitchen workflow and dining room analytics.
            </p>
          </div>
          <div className="project-showcase">
            <div className="project-screen project-screen--bassu">
              <BassuDemo autoAnimate={true} />
            </div>
          </div>
          <div className="container" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/projects/bassu" className="btn btn--primary">
              EXPLORE CASE STUDY
              <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Project 03: Unite */}
        <div className="project project--unite" id="project-unite" style={{ marginTop: '60px' }}>
          <div className="container">
            <div className="project-header">
              <span className="project-number">03</span>
              <span className="project-category">E-COMMERCE</span>
            </div>
            <h3 className="project-title">Unite</h3>
            <p className="project-desc">
              A sophisticated online store experience — from product discovery to checkout, engineered to convert visitors into loyal clients.
            </p>
          </div>
          <div className="project-showcase">
            <div className="project-screen project-screen--unite">
              <UniteDemo />
            </div>
          </div>
          <div className="container" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/projects/unite" className="btn btn--primary">
              EXPLORE CASE STUDY
              <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Website Development Section */}
      <section className="websites" id="websites">
        <div className="container">
          <p className="section-label">DIGITAL EXPERIENCES</p>
          <h2 className="section-title">We build digital experiences.</h2>
          <WebsiteShowcase />
        </div>
      </section>

      {/* Process Section with Connected Dynamic Timeline */}
      <section className="process" id="process">
        <div className="container">
          <div className="process-layout-grid">
            <div className="process-sticky-head rise">
              <p className="section-label">HOW A PROJECT WORKS</p>
              <h2 className="section-title">
                <span className="mask"><span className="in">From problem to solution.</span></span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#6B6B6B', maxWidth: '34ch', lineHeight: 1.6, fontWeight: 300, marginTop: '1rem' }}>
                A disciplined, transparent progression where you evaluate and approve every stage before deployment.
              </p>
            </div>

            <div className="process-timeline" id="processTimeline">
              <div className="process-step-item">
                <span className="step-badge-n">1</span>
                <h3>Understand & Isolate</h3>
                <p>
                  We learn how your business functions daily, identify where friction occurs, and isolate what your software must accomplish.
                </p>
              </div>

              <div className="process-step-item">
                <span className="step-badge-n">2</span>
                <h3>Design & Prototype</h3>
                <p>
                  We design intuitive layouts around your operational flow — ensuring staff require minimal onboarding to work at full speed.
                </p>
              </div>

              <div className="process-step-item">
                <span className="step-badge-n">3</span>
                <h3>Engineer & Validate</h3>
                <p>
                  We engineer reliable, fast, and secure software using clean modern web technologies that do exactly what you need.
                </p>
              </div>

              <div className="process-step-item">
                <span className="step-badge-n">4</span>
                <h3>Launch, Train & Evolve</h3>
                <p>
                  We deploy your system seamlessly, ensure smooth staff transition, and remain available for ongoing optimization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Long-Term Care Panel */}
      <section className="support" id="support">
        <div className="container">
          <div className="support-panel">
            <div>
              <p className="section-label" style={{ color: '#A3A8B5', marginBottom: '0.75rem' }}>LONG-TERM RELIABILITY</p>
              <h2>
                We don't disappear after launch.
                <span className="serif">Software needs continuous care. We keep yours working.</span>
              </h2>
            </div>
            <div className="support-checks-col">
              <ul className="support-checks">
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Proactive security patches and framework updates</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Automated cloud database backups and disaster recovery</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Rapid response fixes whenever an anomaly occurs</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Continuous iterative features and operational adjustments</span>
                </li>
              </ul>
              <Link to="/start-a-project" className="btn btn--primary btn--large" style={{ marginTop: '28px', display: 'inline-flex' }}>
                INQUIRE ABOUT SUPPORT
                <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Cinematic CTA */}
      <section className="final-cta" id="cta">
        <div className="container">
          <h2 className="final-cta-title rise">
            <span className="mask"><span className="in">Have a business problem?</span></span>
            <span className="mask serif">
              <span className="in hero-line--accent">
                <span className="hl-wrap">
                  Let's build the system around it.
                  <svg className="stroke" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M4 13 C 70 4, 150 18, 230 9 S 360 12, 396 5" />
                  </svg>
                </span>
              </span>
            </span>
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
          <p className="final-cta-domain">GameChangerPOS.online</p>
        </div>
      </section>
    </main>
  );
};
