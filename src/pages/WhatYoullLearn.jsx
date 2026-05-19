import React from 'react';
import { Link } from 'react-router-dom';
import './PageStyles.css';

const WhatYoullLearn = () => {
  return (
    <main className="page-container">
      <div className="page-header">
        <h1 className="page-title">What You'll <span className="text-gradient">Learn</span></h1>
      </div>
      <div className="page-content">
        <section className="learning-section">
          <h2>Learning Objectives</h2>
          <div className="objectives-grid">
            <div className="objective-card glass-panel">
              <h3>Climate Risk & Policy</h3>
              <p>Anticipate and respond to climate-related risks, stakeholder pressures, and policy changes in real-time.</p>
            </div>
            <div className="objective-card glass-panel">
              <h3>Net Zero Strategy</h3>
              <p>Prioritize emissions reduction initiatives and investments to achieve long-term net zero goals without sacrificing profit.</p>
            </div>
            <div className="objective-card glass-panel">
              <h3>Data Interpretation</h3>
              <p>Interpret complex data dashboards and emissions reports across Scopes 1, 2, and 3 to assess progress.</p>
            </div>
          </div>
        </section>

        <section className="learning-section text-center">
          <h2>Frameworks</h2>
          <div className="frameworks-list glass-panel">
            CSRD &middot; GRI &middot; Mendelow &middot; Double Materiality &middot; VRIO
          </div>
        </section>

        <div className="page-cta">
          <Link to="/register">
            <button className="btn-premium btn-glow">Register Now</button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default WhatYoullLearn;
