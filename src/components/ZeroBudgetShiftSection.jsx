import React from 'react'

const ZeroBudgetShiftSection = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE SHIFT</p>
              <h2>
                From "No Budget" to "Access Without Liability"
              </h2>
              
            </div>
            {/* right side points */}
            <div>
                
              <p className='hero-para2'>Most companies assume:</p>
          <h2>No budget = No benefits</h2>
          <p className='hero-para2'>That is outdated thinking.</p>
          <p className='hero-para2'>With Mentor:</p>
          <ul className="points">
            
              <li>No capital is locked</li>
              <li>No risk is transferred</li>
              <li>No claims are managed</li>
          
          </ul>
          

          <div className="solution-last-text">
            <span className="statement">YET EMPLOYEES STILL RECEIVE STRUCTURED HEALTHCARE ACCESS.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ZeroBudgetShiftSection
