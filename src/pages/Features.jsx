import React from 'react';
import { Link } from 'react-router-dom';
import './PageStyles.css';

const Features = () => {
  const features = [
    "10 Rounds of Real ESG Crises",
    "Bloomberg-Style Executive Cockpit",
    "AI Board Advisor",
    "CSRD & Mendelow Assessments",
    "Capital Allocation Engine",
    "Leaderboards & Achievements",
    "Market Reality Feed",
    "Junior AI Track"
  ];

  return (
    <main className="page-container">
      <div className="page-header">
        <h1 className="page-title">Platform <span className="text-gradient">Features</span></h1>
      </div>
      <div className="page-content">
        <ul className="features-list">
          {features.map((feature, idx) => (
            <li key={idx} className="feature-item glass-panel">
              <span className="pulse-dot"></span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="page-cta">
          <Link to="/register">
            <button className="btn-premium btn-glow">Book a Demo</button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Features;
