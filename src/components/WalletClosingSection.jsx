import React from 'react'

const WalletClosingSection = () => {
  return (
    <div>
      <section className="insurance-section">
      <div className="insurance-container">
    
        <p className='small-text'>INFRASTRUCTURE MODULE TOOL</p>
        <h1 className="main-heading">
          See How Much You Are Overpaying Today
        </h1>

        <p className="sub-text">
          Analyze your current healthcare spend, uncover hidden inefficiencies, and quantify the savings you can unlock with a structured, wallet-based system built for real-time control.

        </p>

        <div className="button-group">
          <a href="/calculator-insurance" className="btn btn-blue">
            Run Cost and Saving Calculator
          </a>
          <a href="/register" className="btn btn-dark">
            Register Your Company
          </a>
          <a href="/demo" className="btn btn-dark">
            Request Live Demo
          </a>
        </div>

        <p className="bottom-tag">
            IF YOU ARE NOT MEASURING IT, YOU ARE OVERPAYING
        </p>
      </div>
    </section>
    </div>
  )
}

export default WalletClosingSection
