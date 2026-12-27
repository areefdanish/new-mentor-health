import React from 'react'
import Navbar from './Navbar'

const PageHeader = () => {
  return (
    <div>
      <Navbar />
      <main id="main">
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">AI POWERED HEALTH FINTECH INFRASTRUCTURE PLATFORM</p>
            <h1>
              Corporate Health <em style={{ color: 'var(--white)' }}>Benefit Infrastructure</em>
            </h1>
            <p className="hero-para1">BUILD A HEALTHCARE BENEFITS SYSTEM YOUR COMPANY CAN ACTUALLY CONTROL</p>
            <p className="hero-para2">
              Most companies are overspending on healthcare.<br />They just can’t see it.
            </p>
            <p className="hero-description">
              Mentor helps employers move beyond fragmented insurance, manual reimbursement, and disconnected wellness programs. Build one governed healthcare structure across insurance, wallet-based pools, reimbursement, health credit, zero-budget access, and preventive care.
            </p>
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                  Explore Experience <span className="arrow" aria-hidden="true">↓</span>
                </a>
              </span>
              <a className="btn" href="/demo">Request Live Demo</a>
              <a className="btn" href="/design-your-plan">Design Your Benefit Plan</a>
            </div>
          </div>

          <div className="horizontal-animation">
            <p className="horizontal-animation-header">BUILT ON REGULATED, REAL-WORLD INFRASTRUCTURE</p>
            <div className="horizontal-animation-group">
              <ul>
                <li><b>SECP Licensed</b><span className="horizontal-gray-text">TPA INFRASTRUCTURE</span></li>
                <li><b>Shariah Compliant</b><span className="horizontal-gray-text">VALIDATED FRAMEWORK</span></li>
                <li><b>300+ Hospitals</b><span className="horizontal-gray-text">NATIONWIDE NETWORK</span></li>
                <li><b>15,000+ Doctors</b><span className="horizontal-gray-text">SPECIALIST ACCESS</span></li>
                <li><b>700+ Labs &amp; Diagnostics</b><span className="horizontal-gray-text">QUALITY TESTING</span></li>
                <li><b>100+ Pharmacies</b><span className="horizontal-gray-text">INSTANT ACCESS</span></li>
              </ul>
              <ul aria-hidden="true">
                <li><b>SECP Licensed</b><span className="horizontal-gray-text">TPA INFRASTRUCTURE</span></li>
                <li><b>Shariah Compliant</b><span className="horizontal-gray-text">VALIDATED FRAMEWORK</span></li>
                <li><b>300+ Hospitals</b><span className="horizontal-gray-text">NATIONWIDE NETWORK</span></li>
                <li><b>15,000+ Doctors</b><span className="horizontal-gray-text">SPECIALIST ACCESS</span></li>
                <li><b>700+ Labs &amp; Diagnostics</b><span className="horizontal-gray-text">QUALITY TESTING</span></li>
                <li><b>100+ Pharmacies</b><span className="horizontal-gray-text">INSTANT ACCESS</span></li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default PageHeader
