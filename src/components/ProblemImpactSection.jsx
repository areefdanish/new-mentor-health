import React from 'react'

const ProblemImpactSection = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE IMPACT</p>
              <h2>
                Why this matters in Pakistan
              </h2>
              
            </div>
            {/* right side points */}
            <div>
                
              
          <ul className="points">
            
              <li>Most healthcare spending is still out of pocket</li>
              <li>Employees often do not have savings for unexpected treatment</li>
              <li>Employers face rising healthcare cost without enough control</li>
              <li>Preventive care is underused</li>
              <li>Delayed treatment increases financial and clinical risk</li>
          </ul>
          

          <div className="solution-last-text">
            <span className="closer">"The problem is not lack of spending.
The problem is lack of structure."</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ProblemImpactSection
