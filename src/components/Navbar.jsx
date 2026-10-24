import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    document.documentElement.classList.remove('menu-open');
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('menu-open', next);
      return next;
    });
  };

  return (
    <>
      <header className={`nav ${isScrolled ? 'is-scrolled' : ''}`} id="nav">
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="GameChanger POS, home">
            GameChanger<em>POS</em>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <NavLink
              to="/work"
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              Work
            </NavLink>

            <NavLink
              to="/solutions"
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              Solutions
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              About
            </NavLink>

            <NavLink
              to="/start-a-project"
              className="btn btn--primary btn--sm"
              style={{ marginLeft: '12px', textTransform: 'none' }}
            >
              <span>Start a project</span>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </NavLink>
          </nav>

          <button
            className={`menu-btn nav-toggle ${isMobileMenuOpen ? 'is-active' : ''}`}
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            type="button"
          >
            <i></i>
            <i></i>
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      <div className={`menu on-dark ${isMobileMenuOpen ? 'is-open' : ''}`} id="menu" aria-hidden={!isMobileMenuOpen}>
        <nav aria-label="Mobile Navigation">
          <NavLink to="/" style={{ '--n': 0 }} onClick={toggleMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/work" style={{ '--n': 1 }} onClick={toggleMobileMenu}>
            Work
          </NavLink>
          <NavLink to="/solutions" style={{ '--n': 2 }} onClick={toggleMobileMenu}>
            Solutions
          </NavLink>
          <NavLink to="/about" style={{ '--n': 3 }} onClick={toggleMobileMenu}>
            About
          </NavLink>
        </nav>

        <div className="menu-foot">
          <Link to="/start-a-project" className="btn btn--primary" onClick={toggleMobileMenu}>
            <span>Start a project</span>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <p className="serif">Smart software. Powerful business.</p>
        </div>
      </div>
    </>
  );
};
