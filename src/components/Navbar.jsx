import React, { useState } from 'react';
import logo from '../assets/mentor-health-white.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name, e) => {
    if (window.innerWidth <= 1080) {
      e.preventDefault();
      setOpenDropdown(openDropdown === name ? null : name);
    }
  };

  return (
    <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main">
      <link aria-label="Mentor Health" className="logo" to="/">
        <img src={logo} alt="Mentor Health" width="480" height="207" />
      </link>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`} id="navLinks">
        <li className={openDropdown === 'solutions' ? 'open' : ''}>
          <a
            href="/solution"
            onClick={(e) => toggleDropdown('solutions', e)}
          >
            Solutions <span className="mobile-caret">▾</span>
          </a>
          <ul className="menu">
            <li><Link to="/InsuranceRails">Insurance Rail</Link></li>
            <li><a href="/rail-wallet-pool">Wallet-Based Pool Management</a></li>
            <li><a href="/rail-reimbursement">Reimbursement Rail</a></li>
            <li><a href="/rail-zero-budget">Zero Budget Corporate Access</a></li>
            <li><a href="/rail-health-credit">Health Credit</a></li>
            <li><a href="/rail-wellness">Wellness and Preventive Care</a></li>
            <li><a href="/design-your-plan">Design Your Plan</a></li>
            <li><a href="/calculator-insurance">Insurance Calculator</a></li>
          </ul>
        </li>

        <li className={openDropdown === 'ai' ? 'open' : ''}>
          <a href="/ai" onClick={(e) => toggleDropdown('ai', e)}>
            AI <span className="mobile-caret">▾</span>
          </a>
          <ul className="menu">
            <li><a href="/ai">Mentor AI</a></li>
            <li><a href="/dexa">DEXA Use Cases</a></li>
          </ul>
        </li>

        <li><a href="/problems">Problems We Solve</a></li>
        <li><a href="/network">Our Network</a></li>
        <li><a href="/resources">Resources</a></li>
        <li><a href="/culture">Culture</a></li>
        <li><a href="/about">About</a></li>

        {/* Mobile Menu ke andar CTA Buttons */}
        <li className="mobile-nav-actions">
          <a className="btn request-btn" href="/demo">Request Demo</a>
          <a className="btn register-btn" href="/register">Register Company</a>
        </li>
      </ul>

      <div className="nav-btns">
        <button
          className="icon-btn"
          id="sound"
          type="button"
          aria-pressed="false"
          aria-label="Ambient sound"
        >
          <span className="bars">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </span>
        </button>

        <a className="btn request-btn desktop-only-btn" href="/demo">
          Request Demo
        </a>
        <a className="btn register-btn desktop-only-btn" href="/register">
          Register Company
        </a>

        <button
          className={`icon-btn burger ${menuOpen ? 'is-active' : ''}`}
          id="burger"
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
