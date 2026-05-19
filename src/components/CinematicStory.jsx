import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Leaf, Zap, TrendingUp } from 'lucide-react';
import './CinematicStory.css';

const CinematicStory = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Background moves slightly slower than user scrolls for a massive window effect
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  
  // Text moves slightly faster to lift off the background
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  
  // Floating glass card moves even faster for physical 3D separation
  const cardY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="cinematic-section">
      <motion.div 
        className="cinematic-bg"
        style={{ y: bgY, backgroundImage: `url('/cinematic-bg.png')` }}
      />
      
      {/* Matte black to transparent fade for typography readability */}
      <div className="cinematic-overlay"></div>

      <div className="cinematic-content">
        <motion.div style={{ y: textY }} className="cinematic-text">
          <span className="eyebrow">SUSTAINABLE FUTURE</span>
          <h2 className="cinematic-title">Building Tomorrow Through Clean Energy Innovation</h2>
          <p className="cinematic-body">
            We combine sustainability, technology, and innovation to create impactful solutions that shape a greener future for generations.
          </p>
          <div className="cinematic-actions">
            <button className="btn-premium btn-glow">
              Explore Innovation <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

        <motion.div style={{ y: cardY }} className="cinematic-card">
          <div className="card-header">
            <h3>Impact Metrics</h3>
            <div className="live-dot"></div>
          </div>
          
          <div className="metrics-grid">
            <div className="metric-item">
              <Leaf size={24} color="var(--accent-color)" />
              <div className="metric-data">
                <span className="value">2.4M</span>
                <span className="label">Tons CO₂ Offset</span>
              </div>
            </div>
            
            <div className="metric-item">
              <Zap size={24} color="#f59e0b" />
              <div className="metric-data">
                <span className="value">450MW</span>
                <span className="label">Renewable Generated</span>
              </div>
            </div>
            
            <div className="metric-item">
              <TrendingUp size={24} color="#FFFFFF" />
              <div className="metric-data">
                <span className="value">+38%</span>
                <span className="label">ESG Alpha YTD</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CinematicStory;
