import React from 'react';
import './Mission.css';

const Mission: React.FC = () => {
  return (
    <section className="mission">
      <div className="mission-container">
        <div className="mission-header">
          <div className="section-label">OUR IMPACT</div>
          <h2 className="mission-title">Empowering businesses to achieve financial excellence</h2>
          <p className="mission-description">
            From startups to enterprises, companies worldwide rely on our platform to streamline operations and accelerate growth.
          </p>
        </div>
        <div className="mission-stats">
          <div className="mission-stat">
            <div className="mission-stat-number">35%</div>
            <div className="mission-stat-label">Average revenue increase</div>
          </div>
          <div className="mission-stat">
            <div className="mission-stat-number">$2.5M</div>
            <div className="mission-stat-label">Processed monthly</div>
          </div>
          <div className="mission-stat">
            <div className="mission-stat-number">99.9%</div>
            <div className="mission-stat-label">Uptime guarantee</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;

