import React from 'react';
import Icon from '../components/Icon';
import './FuturePayment.css';

const FuturePayment: React.FC = () => {
  return (
    <section className="future-payment">
      <div className="future-payment-container">
        <div className="future-payment-content">
          <div className="future-payment-text">
            <div className="section-label">PLATFORM FEATURES</div>
            <h2 className="section-title">Built for businesses that scale fast.</h2>
            <p className="section-description">
              Powerful tools and intelligent automation that adapt to your business needs, helping you manage finances effortlessly as you grow.
            </p>
          </div>
          <div className="future-payment-features">
            <div className="feature-card">
              <Icon name="transfer" size={48} color="var(--color-dark-grey)" />
              <h3 className="feature-title">Instant Payments</h3>
              <p className="feature-description">
                Send and receive money instantly with zero transaction fees. Schedule recurring payments and automate your cash flow.
              </p>
            </div>
            <div className="feature-card">
              <Icon name="building" size={48} color="var(--color-dark-grey)" />
              <h3 className="feature-title">Multi-Account Management</h3>
              <p className="feature-description">
                Manage multiple accounts from one dashboard. Earn competitive yields on idle funds while maintaining instant access.
              </p>
            </div>
            <div className="feature-card">
              <Icon name="shield" size={48} color="var(--color-dark-grey)" />
              <h3 className="feature-title">Enterprise Security</h3>
              <p className="feature-description">
                Bank-level encryption, multi-factor authentication, and granular access controls to protect your business finances.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FuturePayment;

