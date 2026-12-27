import React from 'react'

const WellnessCareShift = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE SHIFT</p>
              <h2>
               From reactive care to proactive health management
              </h2>
              <p className='hero-para2'>With Mentor:</p>
              <p className='closer'>Healthcare becomes <br /> a continuous system, <br /> not an event.</p>
            </div>
            {/* right side points */}
            <div>
                
              
          <ul className="points">
            
              <li>Risks are identified early</li>
              <li>Employees are engaged proactively</li>
              <li>Interventions happen before escalation</li>
          
          </ul>
          

          <div className="solution-last-text">
            <span className="statement">PREVENTION IS NOT A PROGRAM. IT IS INFRASTRUCTURE.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default WellnessCareShift
