import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className={`nav ${isScrolled ? 'is-scrolled' : ''}`} id="nav">
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            GAMECHANGER <span>POS</span>
          </Link>

          <div className="nav-links">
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
              className={({ isActive }) =>
                `nav-link nav-link--accent ${isActive ? 'nav-link--active-accent' : ''}`
              }
            >
              Start a Project
            </NavLink>
          </div>

          <button
            className={`nav-toggle ${isMobileMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            type="button"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div className={`nav-mobile ${isMobileMenuOpen ? 'is-open' : ''}`} id="navMobile">
        <div className="nav-mobile-inner">
          <NavLink
            to="/"
            className={({ isActive }) => `nav-mobile-link ${isActive ? 'active' : ''}`}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/work"
            className={({ isActive }) => `nav-mobile-link ${isActive ? 'active' : ''}`}
          >
            Work
          </NavLink>
          <NavLink
            to="/solutions"
            className={({ isActive }) => `nav-mobile-link ${isActive ? 'active' : ''}`}
          >
            Solutions
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-mobile-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
          <NavLink
            to="/start-a-project"
            className={({ isActive }) => `nav-mobile-link nav-mobile-link--accent ${isActive ? 'active' : ''}`}
          >
            Start a Project →
          </NavLink>
        </div>
      </div>
    </>
  );
};
