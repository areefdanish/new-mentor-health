import React from 'react'

const WalletBestFit = () => {
  return (
    <div>
       <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">BEST FIT</p>
              <h2>
                Built for Organizations That Want to Control Healthcare Spend, Not Just Fund It
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>large organizations with significant healthcare spend</li>
              <li>companies with 500 plus employees</li>
              <li>annual healthcare budgets above PKR 1 crore</li>
              <li>employers seeking active liquidity control</li>
              <li>organizations that want real-time governance, not year-end surprises</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="closer">"Recommended Add-Ons: Reimbursement Rail, Wellness and Preventive Care, Employer-Backed Health Credit"</span>
            <a href="/design-your-plan" className='btn register-btn'>Run Cost and Savings Calculator</a>
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default WalletBestFit
