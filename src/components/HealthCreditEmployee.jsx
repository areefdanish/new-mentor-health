import React from 'react'

const HealthCreditEmployee = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">EMPLOYER CONTROL & RECOVERY MODELS</p>
              <h2>
                Flexible repayment and recovery options
              </h2>
              <p className='hero-para2'>Design your organization's financial recovery model to ensure continuity without cash flow friction.</p>
              
            </div>
            {/* right side points */}
            <div>
                
              <p className='hero-para2'>Employers retain full control on how credit is settled:</p>
          <ul className="points">
            
              <li>Direct company settlement within agreed cycle</li>
              <li>Salary deduction from employees</li>
              <li>Hybrid recovery models based on policy</li>
          
          </ul>
          

          <div className="solution-last-text">
            <span className="closer">You control repayment.
Mentor controls governance.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default HealthCreditEmployee
