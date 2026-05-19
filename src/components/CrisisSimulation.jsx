import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './CrisisSimulation.css';

const CrisisSimulation = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [50, -100]);
  const card1Y = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const card2Y = useTransform(scrollYProgress, [0, 1], [250, -250]);

  return (
    <section ref={containerRef} className="crisis-container">
      <div className="crisis-bg-gradient"></div>
      
      <div className="crisis-content">
        <motion.div style={{ y: textY }} className="crisis-header">
          <h2 className="section-title text-gradient">Every round. A real ESG crisis.</h2>
          <p className="section-subtitle">Your call.</p>
        </motion.div>

        <div className="crisis-cards">
          <motion.div style={{ y: card1Y }} className="scenario-card">
            <div className="card-indicator warning"></div>
            <h3>Supply Chain Disruption</h3>
            <p>Critical emission violations detected in Tier 2 suppliers. 
               Immediate action required to avoid non-compliance fines.</p>
            <div className="card-metrics">
              <div className="metric">
                <span>Impact</span>
                <span className="value text-red">-12% ROI</span>
              </div>
              <div className="metric">
                <span>Timeframe</span>
                <span className="value">48 Hours</span>
              </div>
            </div>
          </motion.div>

          <motion.div style={{ y: card2Y }} className="scenario-card">
            <div className="card-indicator critical"></div>
            <h3>Carbon Tax Policy Shift</h3>
            <p>New regulations enacted in EU markets. 
               Current asset allocation exposes 30% of portfolio to high taxation.</p>
            <div className="card-metrics">
              <div className="metric">
                <span>Exposure</span>
                <span className="value text-red">$4.2B</span>
              </div>
              <div className="metric">
                <span>Action</span>
                <span className="value text-green">Reallocate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CrisisSimulation;
