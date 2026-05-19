import React from 'react';
import { Activity, TrendingUp, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import './AnalyticsDashboard.css';

const AnalyticsDashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="analytics-container">
      <div className="analytics-header">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="section-title"
        >
          See where you stand.
        </motion.h2>
      </div>

      <motion.div 
        className="dashboard-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="dash-card main-chart glass-panel">
          <div className="card-top">
            <h4>Carbon Trajectory</h4>
            <span className="live-badge"><span className="pulse-dot"></span> LIVE</span>
          </div>
          <div className="chart-placeholder">
            <svg viewBox="0 0 100 40" className="mock-line-chart" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradientGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E422D" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#1E422D" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="gradientGray" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5F6368" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#5F6368" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon fill="url(#gradientGreen)" points="0,40 0,35 20,30 40,32 60,15 80,20 100,5 100,40" />
              <polyline fill="none" stroke="#1E422D" strokeWidth="0.8" points="0,35 20,30 40,32 60,15 80,20 100,5" />
              
              <polygon fill="url(#gradientGray)" points="0,40 0,25 20,28 40,20 60,25 80,10 100,15 100,40" />
              <polyline fill="none" stroke="#5F6368" strokeWidth="0.4" strokeDasharray="1 1" points="0,25 20,28 40,20 60,25 80,10 100,15" />
            </svg>
            <div className="chart-grid"></div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="dash-card stat-card glass-panel">
          <Activity size={24} color="#1E422D" />
          <div className="stat-info">
            <h5>ESG Alpha</h5>
            <div className="stat-number">+3.24%</div>
            <div className="stat-trend text-green"><TrendingUp size={14}/> 0.8% YTD</div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="dash-card stat-card glass-panel">
          <AlertTriangle size={24} color="#5F6368" />
          <div className="stat-info">
            <h5>Risk Exposure</h5>
            <div className="stat-number">Medium</div>
            <div className="stat-trend">Scope 3 pending</div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="dash-card terminal-feed glass-panel">
          <h4>Terminal Feed</h4>
          <ul className="feed-list">
            <li><span className="time">10:42</span> <span className="text-green">BUY</span> Renewable Tech ETF</li>
            <li><span className="time">10:38</span> <span className="text-red">ALRT</span> Policy shift in EU</li>
            <li><span className="time">10:15</span> <span className="text-blue">INFO</span> Q3 Emissions report</li>
            <li><span className="time">09:59</span> <span className="text-green">BUY</span> Carbon Credits VCM</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AnalyticsDashboard;
