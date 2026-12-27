import React from 'react'

const InsuranceProblemSection = () => {
  return (
    <div>
        <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE PROBLEM</p>
              <h2>
                Why Traditional <br /> Insurance Fails
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>No visibility into true utilization cost</li>
              <li>Broker-driven margins inflate pricing</li>
              <li>Manual sales processes create friction and delays</li>
              <li>Rigid structures limit flexibility across workforce segments</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="statement">YOU PAY FOR INSURANCE. BUT YOU DON’T CONTROL WHAT YOU PAY.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default InsuranceProblemSection
