import React from 'react';
import Button from '../components/Button';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">F</div>
          <span className="logo-text">FinTech</span>
        </div>
        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#customers">Customers</a>
          <a href="#pricing">Pricing</a>
          <a href="#learn">Learn</a>
        </nav>
        <div className="header-actions">
          <Button variant="secondary" size="small">Login</Button>
          <Button variant="primary" size="small">Sign Up</Button>
        </div>
      </div>
    </header>
  );
};

export default Header;

