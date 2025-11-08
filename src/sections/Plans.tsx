import React from 'react';
import Card from '../components/Card';
import './Plans.css';

const Plans: React.FC = () => {
  return (
    <section className="plans">
      <div className="plans-container">
        <div className="plans-label">SELECT YOUR PLAN</div>
        <div className="plans-grid">
          <Card variant="plan" className="plan-card">
            <div className="plan-header">
              <h3 className="plan-name">Starter</h3>
              <div className="plan-price">$29/month</div>
            </div>
            <div className="plan-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Card>
          <Card variant="plan" className="plan-card premium">
            <div className="plan-header">
              <h3 className="plan-name">Professional</h3>
              <div className="plan-price">$99/month</div>
            </div>
            <div className="plan-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Plans;

