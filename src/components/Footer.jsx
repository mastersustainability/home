import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  
  if (location.pathname === '/register') return null;

  return (
    <footer className="footer-container">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="logo-area">
            <div className="logo-icon" style={{width: '20px', height: '20px'}}>
              <div className="logo-ring"></div>
              <div className="logo-ring inner"></div>
              <div className="logo-core"></div>
            </div>
            <span className="logo-text">MASTERSUSTAINABILITY</span>
          </div>
          <p className="footer-tagline">Leading the future of executive ESG decisions.</p>
        </div>

        <div className="footer-links">
          <div className="link-group">
            <h4>Navigation</h4>
            <Link to="/how-it-works">How It Works</Link>
            <Link to="/what-youll-learn">What You'll Learn</Link>
            <Link to="/features">Features</Link>
            <Link to="/who-its-for">Who It's For</Link>
            <Link to="/pricing">Pricing</Link>
          </div>
          <div className="link-group">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <div className="link-group">
            <h4>Newsletter</h4>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="submit" className="btn-secondary" style={{padding: '8px 16px', fontSize: '0.8rem', background: '#FFFFFF', color: 'var(--accent-color)', border: 'none'}}>Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mastersustainability. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
