import React from 'react'

const HealthCreditStrategy = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">STRATEGIC POSITIONING SECTION</p>
              <h2>
                Bridge between <br /> reimbursement <br /> and full funding
              </h2>
              <p className='hero-para2'>Health Credit sits between:</p>

              <ul className='chips-row'>
                <li>Reimbursement model</li>
                <li>Wallet or insurance models</li>
              </ul>
              
            </div>
            {/* right side points */}
            <div>
          <p className='hero-para2'>It allows organizations to:</p>
          <ul className="points">
            
              <li>Enable immediate care</li>
              <li>Manage cash flow</li>
              <li>Transition gradually into funded structures</li>
              
          
          </ul>
          
          
        </div>
          </div>

        </section>
    </div>
  )
}

export default HealthCreditStrategy
