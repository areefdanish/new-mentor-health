import React from 'react'

const ZeroBudgetBestFit = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">BEST FIT</p>
              <h2>
                This model is <br /> suitable when:
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>Employer budget does not allow healthcare sponsorship</li>
              <li>Company still wants to offer meaningful employee value</li>
              <li>Employees need cost savings in high inflation environment</li>
              <li>Organization wants a no-risk entry into healthcare benefits</li>
              <li>Leadership wants visibility before committing capital</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="closer">"This is not a replacement for funded benefits. This is a starting point. When ready, you can layer insurance, pools, or reimbursement on top."</span>
            <a href="/design-your-plan" className='btn register-btn'>Design Your Benefit Plan</a>
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ZeroBudgetBestFit
