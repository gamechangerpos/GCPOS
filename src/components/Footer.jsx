import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="foot" id="footer">
      <div className="container">
        <div className="footer-wrap">
          <div>
            <p className="brand-big">
              GameChanger<em>POS</em>
            </p>
            <p className="tag">Smart software. Powerful business.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <Link to="/work">Work</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/about">About</Link>
            <Link to="/start-a-project">Start a project</Link>
          </nav>

          <div className="footer-legal">
            <span>© {new Date().getFullYear()} GameChanger POS. All rights reserved.</span>
            <span style={{ marginLeft: 'auto' }}>GameChangerPOS.online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
