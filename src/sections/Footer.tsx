import React from 'react';
import Icon from '../components/Icon';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">
            <div className="logo-icon">F</div>
            <span className="logo-text">FinTech</span>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-column-title">Solutions</h4>
              <ul className="footer-list">
                <li><a href="#small-business">Small Business</a></li>
                <li><a href="#enterprise">Enterprise</a></li>
                <li><a href="#developers">Developers</a></li>
                <li><a href="#api">API Access</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Company</h4>
              <ul className="footer-list">
                <li><a href="#about">About Us</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#press">Press Kit</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Resources</h4>
              <ul className="footer-list">
                <li><a href="#blog">Blog</a></li>
                <li><a href="#documentation">Documentation</a></li>
                <li><a href="#guides">Guides</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-social">
            <div className="social-label">Follow us on</div>
            <div className="social-icons">
              <a href="#twitter" className="social-icon">
                <Icon name="twitter" size={24} color="var(--color-teal)" />
              </a>
              <a href="#linkedin" className="social-icon">
                <Icon name="linkedin" size={24} color="var(--color-teal)" />
              </a>
              <a href="#facebook" className="social-icon">
                <Icon name="facebook" size={24} color="var(--color-teal)" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-copyright">
          ©FinTech 2024. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

