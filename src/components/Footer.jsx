import React from 'react';
import footerlogo from '../assets/mentor-health-white.png'
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="website-footer">
      <div className="footer-container">
        <div className="footer-top-columns">
          {/* Column 1: Brand Info */}
          <div className="footer-brand-column">
            <div className="footer-logo-img">
              <img src={footerlogo} alt="" />
            </div>
            <p className="footer-brand-description">
              Health Fintech Infrastructure as a Service. One platform to finance, govern, and optimize employee healthcare benefits.
            </p>
            <a className="footer-email-text" href="mailto:corporatebusiness@thementorhealth.com">
              corporatebusiness@thementorhealth.com
            </a>
          </div>

          {/* Column 2: Solutions */}
          <div className="footer-links-column">
            <h4>Solutions</h4>
            <ul>
              <li><Link to="/InsuranceRails">Insurance Rail</Link></li>
              <li><Link to="/rail-wallet-pool">Wallet Pool Management</Link></li>
              <li><Link to="/rail-reimbursement">Reimbursement Rail</Link></li>
              <li><Link to="/rail-zero-budget">Zero Budget Access</Link></li>
              <li><Link to="/rail-health-credit">Health Credit Facility</Link></li>
              <li><Link to="/rail-wellness">Wellness and Preventive</Link></li>
            </ul>
          </div>

          {/* Column 3: Calculators */}
          <div className="footer-links-column">
            <h4>Calculators</h4>
            <ul>
              <li><Link to="/design-plan">Design Your Plan</Link></li>
              <li><Link to="/calculator-quick">Quick Cost Estimator</Link></li>
              <li><Link to="/calculator-advanced">Advanced Calculator</Link></li>
              <li><Link to="/insurance-estimator">Insurance Premium Estimator</Link></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="footer-links-column">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Copyright Bar */}
        <div className="footer-bottom-bar">
          <span>© 2025 Mentor Health. All rights reserved.</span>
          <span>Built in Singapore. Operational across Pakistan, UAE, USA</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
