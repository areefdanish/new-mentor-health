import React from 'react'

const HealthCreditProblem = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE PROBLEM</p>
              <h2>
                Employees delay treatment because they cannot pay upfront.
              </h2>
            </div>
            {/* right side points */}
            <div>
              <p className='hero-para2'>In Pakistan, most employees do not keep savings for healthcare.</p>
              <p className='hero-para2'>When treatment is needed:</p>
          
          <ul className="points">
            
              <li>Employees postpone care</li>
              <li>Or borrow money urgently</li>
              <li>Or avoid treatment altogether</li>
              
          
          </ul>
          <p className='hero-para2'>At the same time:</p>
          <ul className="points">
            
              <li>Employers prefer reimbursement models</li>
              <li>But cannot fund upfront cashless systems</li>          
          </ul>
          <p className='hero-para2'></p>
          <p className='closer'>Care is needed. Money is not available at the moment of need.</p>
          <div className="solution-last-text">
            <span className="statement">DELAYED CARE INCREASES RISK. OUT-OF-POCKET STRESS INCREASES FINANCIAL BURDEN.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default HealthCreditProblem
