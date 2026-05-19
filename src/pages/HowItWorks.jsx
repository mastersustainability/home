import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './PageStyles.css';

const HowItWorks = () => {
  const steps = [
    "Read Briefing", "Complete Assessment", "Choose Strategy", 
    "Allocate Capital", "Commit", "See Consequences"
  ];

  return (
    <main className="page-container">
      <div className="page-header">
        <h1 className="page-title">How It <span className="text-gradient">Works</span></h1>
      </div>
      <div className="page-content">
        <div className="steps-grid">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              className="step-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="step-number">0{idx + 1}</div>
              <h3>{step}</h3>
            </motion.div>
          ))}
        </div>
        <div className="page-cta">
          <Link to="/register">
            <button className="btn-premium btn-glow">Start Free Demo</button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default HowItWorks;
