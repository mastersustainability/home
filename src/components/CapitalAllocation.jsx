import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, DollarSign } from 'lucide-react';
import './CapitalAllocation.css';

const CapitalAllocation = () => {
  const [activeBranch, setActiveBranch] = useState('renewable');

  const branches = {
    renewable: { title: "Renewable Energy Pivot", impact: "+24% ESG Score", risk: "Low", return: "8.5%" },
    carbon: { title: "Carbon Capture Investment", impact: "+15% ESG Score", risk: "Medium", return: "12%" },
    supply: { title: "Sustainable Supply Chain", impact: "+30% ESG Score", risk: "High", return: "6%" }
  };

  return (
    <section className="allocation-container">
      <div className="allocation-header">
        <h2 className="section-title">Three paths. One budget.</h2>
        <p className="section-subtitle">Real consequences.</p>
      </div>

      <div className="allocation-interactive">
        <div className="fund-source glass-panel">
          <DollarSign size={32} color="#00ffcc" />
          <h3>$500M</h3>
          <p>Available Capital</p>
        </div>

        <div className="flow-lines">
          {Object.keys(branches).map((key) => (
            <div 
              key={key} 
              className={`flow-line ${activeBranch === key ? 'active' : ''}`}
            ></div>
          ))}
        </div>

        <div className="branches">
          {Object.entries(branches).map(([key, data]) => (
            <motion.div 
              key={key}
              className={`branch-card glass-panel ${activeBranch === key ? 'active' : ''}`}
              onClick={() => setActiveBranch(key)}
              whileHover={{ scale: 1.02 }}
            >
              <h4>{data.title}</h4>
              <div className="branch-stats">
                <div className="stat"><span>Impact:</span> <span className="text-green">{data.impact}</span></div>
                <div className="stat"><span>Risk:</span> {data.risk}</div>
                <div className="stat"><span>Est. Return:</span> {data.return}</div>
              </div>
              <button className="branch-btn"><ArrowRight size={16} /></button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapitalAllocation;
