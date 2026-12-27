import React from 'react';
import footerlogo from '../assets/mentor-health-white.png'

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
              <li><a href="/rail-insurance">Insurance Rail</a></li>
              <li><a href="/rail-wallet-pool">Wallet Pool Management</a></li>
              <li><a href="/rail-reimbursement">Reimbursement Rail</a></li>
              <li><a href="/rail-zero-budget">Zero Budget Access</a></li>
              <li><a href="/rail-health-credit">Health Credit Facility</a></li>
              <li><a href="/rail-wellness">Wellness and Preventive</a></li>
            </ul>
          </div>

          {/* Column 3: Calculators */}
          <div className="footer-links-column">
            <h4>Calculators</h4>
            <ul>
              <li><a href="/design-plan">Design Your Plan</a></li>
              <li><a href="/calculator-quick">Quick Cost Estimator</a></li>
              <li><a href="/calculator-advanced">Advanced Calculator</a></li>
              <li><a href="/insurance-estimator">Insurance Premium Estimator</a></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="footer-links-column">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
              <li><a href="/terms-of-service">Terms of Service</a></li>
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
