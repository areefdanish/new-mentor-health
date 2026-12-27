import React from 'react'

const ReimbursermentShiftSection = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE SHIFT</p>
              <h2>
                Reimbursement becomes a digital system.
              </h2>
              <p className='hero-para2'>With Mentor, reimbursement is no longer a process. It becomes infrastructure.</p>
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>Employers define benefit structures or approve case by case.</li>
              <li>AI validates claims against defined rules.</li>
              <li>Wallets manage disbursement and usage.</li>
          
          </ul>
          <p className='closer'>Every claim follows logic. <br />
            Every action is tracked. <br />
            Every rupee is visible. <br />
          </p>

          <div className="solution-last-text">
            <span className="statement">YOU PAY FOR INSURANCE. BUT YOU DON’T CONTROL WHAT YOU PAY.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ReimbursermentShiftSection
