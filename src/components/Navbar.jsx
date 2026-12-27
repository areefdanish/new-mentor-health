import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main">
      <Link aria-label="Mentor Health" className="logo" to="/" onClick={closeMenu}>
        <img src={logo} alt="Mentor Health" width="480" height="207" />
      </Link>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`} id="navLinks">
        <li className={openDropdown === 'solutions' ? 'open' : ''}>
          <Link
            to="/solution"
            onClick={(e) => toggleDropdown('solutions', e)}
          >
            Solutions <span className="mobile-caret">▾</span>
          </Link>
          <ul className="menu">
            <li><Link to="/InsuranceRails" onClick={closeMenu}>Insurance Rail</Link></li>
            <li><Link to="/rail-wallet-pool" onClick={closeMenu}>Wallet-Based Pool Management</Link></li>
            <li><Link to="/rail-reimbursement" onClick={closeMenu}>Reimbursement Rail</Link></li>
            <li><Link to="/rail-zero-budget" onClick={closeMenu}>Zero Budget Corporate Access</Link></li>
            <li><Link to="/rail-health-credit" onClick={closeMenu}>Health Credit</Link></li>
            <li><Link to="/rail-wellness" onClick={closeMenu}>Wellness and Preventive Care</Link></li>
            <li><Link to="/design-your-plan" onClick={closeMenu}>Design Your Plan</Link></li>
            <li><Link to="/calculator-insurance" onClick={closeMenu}>Insurance Calculator</Link></li>
          </ul>
        </li>

        <li className={openDropdown === 'ai' ? 'open' : ''}>
          <Link to="/ai" onClick={(e) => toggleDropdown('ai', e)}>
            AI <span className="mobile-caret">▾</span>
          </Link>
          <ul className="menu">
            <li><Link to="/ai" onClick={closeMenu}>Mentor AI</Link></li>
            <li><Link to="/dexa" onClick={closeMenu}>DEXA Use Cases</Link></li>
          </ul>
        </li>

        <li><Link to="/problems" onClick={closeMenu}>Problems We Solve</Link></li>
        <li><Link to="/network" onClick={closeMenu}>Our Network</Link></li>
        <li><Link to="/resources" onClick={closeMenu}>Resources</Link></li>
        <li><Link to="/culture" onClick={closeMenu}>Culture</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>

        {/* Mobile Menu ke andar CTA Buttons */}
        <li className="mobile-nav-actions">
          <Link className="btn request-btn" to="/demo" onClick={closeMenu}>Request Demo</Link>
          <Link className="btn register-btn" to="/register" onClick={closeMenu}>Register Company</Link>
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

        <Link className="btn request-btn desktop-only-btn" to="/demo" onClick={closeMenu}>
          Request Demo
        </Link>
        <Link className="btn register-btn desktop-only-btn" to="/register" onClick={closeMenu}>
          Register Company
        </Link>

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
