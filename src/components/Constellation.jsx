import React from 'react';
import { motion } from 'framer-motion';
import './Constellation.css';

const competencies = [
  "Environmental Awareness", "Risk Awareness and Management", "Systems Thinking",
  "Measurement and Analysis", "Strategic Decision Making", "Stakeholder Management",
  "Analysis and Business Acumen", "Ethical Leadership", "Innovative Strategy",
  "Operational Efficiency", "Financial Decision Making"
];

const Constellation = () => {
  return (
    <section className="constellation-container">
      <div className="constellation-header">
        <h2 className="section-title">11 Competencies. One Simulation.</h2>
      </div>
      
      <div className="constellation-graph">
        {competencies.map((comp, idx) => {
          const angle = (idx / competencies.length) * 2 * Math.PI;
          const radius = idx % 2 === 0 ? 180 : 280;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <motion.div 
              key={idx}
              className="node-container"
              style={{ top: '50%', left: '50%', marginTop: '-16px', marginLeft: '-16px' }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              whileInView={{ x, y, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: idx * 0.1, type: "spring", stiffness: 50 }}
            >
              <div className="node-point pulse-dot"></div>
              <div className="node-label glass-panel">{comp}</div>
            </motion.div>
          );
        })}
        
        <div className="center-node glass-panel">
          <span className="text-gradient">MASTER</span>
        </div>
      </div>
    </section>
  );
};

export default Constellation;
