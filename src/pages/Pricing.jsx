import React from 'react';
import { Link } from 'react-router-dom';
import './PageStyles.css';

const Pricing = () => {
  return (
    <main className="page-container">
      <div className="page-header">
        <h1 className="page-title">Pricing <span className="text-gradient">Plans</span></h1>
      </div>
      <div className="page-content">
        <div className="pricing-grid">
          <div className="pricing-card glass-panel">
            <h3>Individual</h3>
            <p className="price text-gradient">Get in Touch</p>
            <p>For independent learners and professionals.</p>
            <button className="btn-premium">Contact Us</button>
          </div>
          <div className="pricing-card glass-panel featured">
            <h3>University</h3>
            <p className="price text-gradient">Get in Touch</p>
            <p>For large-scale case competitions.</p>
            <button className="btn-premium btn-glow">Contact Us</button>
          </div>
          <div className="pricing-card glass-panel">
            <h3>Enterprise</h3>
            <p className="price text-gradient">Get in Touch</p>
            <p>For corporate L&D and executive training.</p>
            <button className="btn-premium">Contact Us</button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Pricing;
