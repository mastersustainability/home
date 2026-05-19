import React from 'react';
import './PageStyles.css';

const WhoItsFor = () => {
  return (
    <main className="page-container">
      <div className="page-header">
        <h1 className="page-title">Who It's <span className="text-gradient">For</span></h1>
      </div>
      <div className="page-content">
        <div className="audience-grid">
          <div className="audience-card glass-panel">
            <h3>Universities & Business Schools</h3>
            <p>Run ESG case competitions at scale.</p>
          </div>
          <div className="audience-card glass-panel">
            <h3>Corporate L&D & HR</h3>
            <p>Assess leadership decision-making under pressure.</p>
          </div>
          <div className="audience-card glass-panel">
            <h3>Sustainability Professionals</h3>
            <p>Sharpen your strategic edge with real frameworks.</p>
          </div>
          <div className="audience-card glass-panel">
            <h3>Individual Learners</h3>
            <p>Prepare for ESG roles and executive interviews.</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default WhoItsFor;
