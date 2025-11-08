import React from 'react';
import Card from '../components/Card';
import './Step.css';

const Step: React.FC = () => {
  return (
    <section className="step-section">
      <div className="step-container">
        <div className="step-header">
          <div className="step-label">GET STARTED</div>
          <h2 className="step-title">Start earning on your cash reserves in three simple steps.</h2>
        </div>
        <div className="step-cards">
          <Card variant="step" className="step-card">
            <div className="step-number">1</div>
            <h3 className="step-card-title">Create Your Account</h3>
            <p className="step-card-description">
              Complete a quick registration and verify your business details in minutes.
            </p>
          </Card>
          <Card variant="step" className="step-card">
            <div className="step-number">2</div>
            <h3 className="step-card-title">Fund Your Account</h3>
            <p className="step-card-description">
              Connect your bank account and transfer funds securely. Start earning immediately.
            </p>
          </Card>
          <Card variant="step" className="step-card">
            <div className="step-number">3</div>
            <h3 className="step-card-title">Watch It Grow</h3>
            <p className="step-card-description">
              Monitor your earnings in real-time. Access your funds instantly whenever you need them.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Step;

