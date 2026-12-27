import React from 'react'

const HealthCreditBestFit = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">BEST FIT</p>
              <h2>
                Health Credit works best for organizations that:
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>Prefer reimbursement but need faster access for employees</li>
              <li>Face short-term cash flow constraints</li>
              <li>Do not want to lock capital in advance</li>
              <li>Want to ensure employees do not delay treatment</li>
              <li>Need continuity of care without financial friction</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="closer">"This is not financing risk. This is structured liquidity under governance."</span>
            <a href="/design-your-plan" className='btn register-btn'>Request Eligiblity Assessment</a>
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default HealthCreditBestFit
