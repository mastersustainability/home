import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-container">
      <div className="cta-content glass-panel">
        <h2 className="cta-title">Join the institutions transforming ESG education.</h2>
        <div className="cta-actions">
          <button className="btn-premium btn-glow">Register Now</button>
          <button className="btn-premium">Explore Features</button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
