import React from 'react'

const WalletPageHeader = () => {
  return (
    <div>
       <main id="main">
       
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">WALLET-BASED POOL MODULE - POWERED BY MENTOR TPA</p>
            <h1>
              Turn Healthcare Funding <br /> Into a Controlled System
            </h1>
            <p className="hero-para2">Fund healthcare dynamically through structured digital wallets. Define rules. Control burn. Retain unused capital.</p>
            <p className="hero-description">
             No reimbursements. No locked premiums. No wasted spend.
            </p>
            <p className="hero-description">
              CONTROL THE BUDGET. CONTROL THE OUTCOME.
            </p>
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                    Run Cost and Savings Calculator
                </a>
              </span>
              <a className="btn" href="/demo">Request Live Demo</a>
             
            </div>
          </div>

         
        </section>
      </main>
    </div>
  )
}

export default WalletPageHeader
