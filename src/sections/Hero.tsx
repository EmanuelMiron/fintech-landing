import React, { useState } from 'react';
import Button from '../components/Button';
import './Hero.css';

const Hero: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [email, setEmail] = useState('');

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Transform your business finances with intelligent automation and real-time insights.
            </h1>
            <p className="hero-description">
              Streamline payments, optimize cash flow, and unlock growth with our comprehensive financial platform designed for modern businesses.
            </p>
            <div className="hero-cta">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="email-input"
              />
              <Button variant="primary" size="large" className="hero-button">
                Get Started
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Button>
            </div>
            <div className="hero-integrations">
              <div className="integration-logo">Klarna.</div>
              <div className="integration-logo">coinbase</div>
              <div className="integration-logo">instacart</div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="payment-card">
              <div className="payment-card-header">
                <div className="user-info">
                  <div className="user-avatar"></div>
                  <div>
                    <div className="user-name">Alex Morgan</div>
                    <div className="user-email">alex.morgan@company.com</div>
                  </div>
                </div>
                <div className="credit-card-overlay">
                  <div className="credit-card">
                    <div className="card-label">Credit Card</div>
                    <div className="card-number">234 **** ****</div>
                    <div className="card-badges">
                      <span className="visa">VISA</span>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <rect x="2" y="6" width="20" height="12" rx="2" fill="currentColor" opacity="0.1"/>
                        <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="payment-card-body">
                <div className="invoice-label">Payment Due</div>
                <div className="invoice-amount">$12,450.00</div>
                <div className="invoice-date">December 15, 2024</div>
              </div>
              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="credit-card"
                    checked={paymentMethod === 'credit-card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Credit Card</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="bank-account"
                    checked={paymentMethod === 'bank-account'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Bank Account</span>
                </label>
              </div>
              <Button variant="primary" size="large" className="pay-button">
                Pay
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

