import React from 'react'

const ReimbursementBestFit = () => {
  return (
    <div>
       <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">BEST FIT</p>
              <h2>
                Reimbursement works best for companies that:
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>Already operate reimbursement-based benefits</li>
              <li>Want to digitize without changing their model</li>
              <li>Want to digitize without changing their model</li>
              <li>Need auditability and compliance</li>
              <li>Want flexibility between structured and case-based approvals</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="closer">"Define rules. Or approve case by case. Operate internally. Or let Mentor manage. The system adapts to your organization."</span>
            <a href="/design-your-plan" className='btn register-btn'>Run Cost and Savings Calculator</a>
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ReimbursementBestFit
