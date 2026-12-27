import React from 'react'

const InsuranceCalculatorHeader = () => {
  return (
    <div>
      <main id="main">
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">INSURANCE STRUCTURING & NEGOTIATION ENGINE</p>
            <h1>
              Structure the right healthcare benefit. Negotiate intelligently.
            </h1>
            <p className="hero-para2">Model your annual group health premium or takaful contribution. Compare options, authorize Mentor to negotiate with insurers, and lock the best price all in one structured flow.</p>
            
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                  Start Estimation
                </a>
              </span>
              <a className="btn" href="/demo">See how it works</a>
              
            </div>
          </div>

          
        </section>
      </main>
    </div>
  )
}

export default InsuranceCalculatorHeader
