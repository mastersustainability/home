import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const ctaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e) => {
    if (!ctaRef.current) return;
    const { left, top, width, height } = ctaRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.3;
    const y = (e.clientY - top - height / 2) * 0.3;
    ctaRef.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (!ctaRef.current) return;
    ctaRef.current.style.transform = `translate(0px, 0px)`;
  };

  const navItems = [
    { name: 'How It Works', path: '/how-it-works' },
    { name: "What You'll Learn", path: '/what-youll-learn' },
    { name: 'Features', path: '/features' },
    { name: "Who It's For", path: '/who-its-for' },
    { name: 'Pricing', path: '/pricing' }
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="logo-area" style={{ textDecoration: 'none' }}>
          <div className="logo-icon">
            <div className="logo-ring"></div>
            <div className="logo-ring inner"></div>
            <div className="logo-core"></div>
          </div>
          <span className="logo-text">MASTERSUSTAINABILITY</span>
        </Link>

        <nav className="nav-links">
          {navItems.map((item) => (
            <Link key={item.name} to={item.path} className="nav-link">
              {item.name}
              <span className="underline"></span>
            </Link>
          ))}
        </nav>

        <div className="nav-cta">
          <div 
            className="magnetic-wrapper"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            ref={ctaRef}
          >
            <Link to="/register">
              <button className="btn-premium nav-btn">Register</button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
