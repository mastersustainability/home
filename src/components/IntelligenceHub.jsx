import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './IntelligenceHub.css';

const hubFeatures = [
  {
    image: "/kpi_dashboard.png",
    title: "KPI Dashboard",
    desc: "Monitor your ESG performance metrics in real-time."
  },
  {
    image: "/decision_workspace.png",
    title: "Decision Workspace",
    desc: "Evaluate and lock in your strategic corporate actions."
  },
  {
    image: "/intelligence_hub.png",
    title: "Intelligence Hub",
    desc: "Leverage AI-driven insights to navigate incoming crises."
  }
];

const FeatureBlock = ({ feature, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`feature-block ${isEven ? 'even' : 'odd'}`}>
      <motion.div style={{ y: imgY, opacity }} className="feature-image-container">
        <div className="feature-image-wrapper glass-panel">
          <img src={feature.image} alt={feature.title} className="feature-image" />
        </div>
      </motion.div>
      <motion.div style={{ y: textY, opacity }} className="feature-text-container">
        <h3 className="feature-title">{feature.title}</h3>
        <p className="feature-desc">{feature.desc}</p>
        <button className="btn-premium feature-btn">Explore Module</button>
      </motion.div>
    </div>
  );
};

const IntelligenceHub = () => {
  return (
    <section className="hub-container">
      <div className="hub-header">
        <h2 className="section-title">Intelligence Hub</h2>
        <p className="section-subtitle">A centralized workspace for executive decision-making</p>
      </div>
      
      <div className="hub-features">
        {hubFeatures.map((feature, idx) => (
          <FeatureBlock key={idx} feature={feature} index={idx} />
        ))}
      </div>
    </section>
  );
};

export default IntelligenceHub;
