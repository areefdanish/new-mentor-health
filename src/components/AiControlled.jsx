import React from 'react'

const AiControlled = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              
              <h2>
                Owned Intelligence. Controlled Outcomes.
              </h2>
              <p className='hero-para2'>Mentor’s broader technology direction calls for self-hosted intelligence, modular architecture, and autonomous AI integration by design.</p>
              <p className='statement'>DEXA is part of Mentor’s owned intelligence strategy. It is not a dependency-driven chat layer; it is the intelligence fabric across healthcare benefits and claims</p>
            </div>
            {/* right side points */}
            <div>
                
              
          <ul className="chips-row">
            
              <li>GOVERNED HEALTHCARE WORKFLOWS</li>
              <li>SECURE ENTERPRISE USE</li>
              <li>MULTI-TENANT DEPLOYMENT</li>
              <li>EXTENSIBLE ACROSS STAKEHOLDERS</li>
              <li>AUTONOMOUS HEALTHCARE OPERATIONS</li>
          
          </ul>
          
        <p className='live'>SOVEREIGN DATA SHIELD ACTIVE</p>
          
        </div>
          </div>

        </section>
    </div>
  )
}

export default AiControlled
