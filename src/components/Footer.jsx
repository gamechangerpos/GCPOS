import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              GAMECHANGER <span>POS</span>
            </Link>
            <p className="footer-tagline">Software that moves your business forward.</p>
          </div>

          <div className="footer-links">
            <Link to="/work">Work</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/about">About</Link>
            <Link to="/start-a-project">Start a Project</Link>
          </div>

          <div className="footer-bottom">
            <span className="footer-domain">GameChangerPOS.online</span>
            <span className="footer-copy">© {new Date().getFullYear()} GameChanger POS. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
