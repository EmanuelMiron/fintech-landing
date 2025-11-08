import React from 'react';
import './Integrations.css';

const Integrations: React.FC = () => {
  return (
    <section className="integrations">
      <div className="integrations-container">
        <div className="integration-logos">
          <div className="integration-logo">Klarna.</div>
          <div className="integration-logo">coinbase</div>
          <div className="integration-logo">instacart</div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;

