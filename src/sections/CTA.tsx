import React from 'react';
import Button from '../components/Button';
import Icon from '../components/Icon';
import './CTA.css';

const CTA: React.FC = () => {
  return (
    <section className="cta">
      <div className="cta-container">
        <div className="cta-content">
          <div className="cta-text">
            <div className="cta-label">START TODAY</div>
            <h2 className="cta-title">Ready to transform your business finances?</h2>
            <p className="cta-description">
              Join thousands of businesses already using our platform to streamline payments, optimize cash flow, and drive growth.
            </p>
          </div>
          <div className="cta-actions">
            <Button variant="primary" size="large" className="cta-primary">
              Start Free Trial
            </Button>
            <Button variant="outline" size="large" className="cta-secondary">
              Learn More
              <Icon name="arrow-right" size={20} color="var(--color-teal)" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

