import React from 'react'

const WellnessCareProblem = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE PROBLEM</p>
              <h2>
                Most healthcare spend begins too late.
              </h2>
              
            </div>
            {/* right side points */}
            <div>
                
              <p className='hero-para2'>Organizations typically invest in healthcare only when:</p>
          
          <ul className="points">
            
              <li>Employees are already sick</li>
              <li>Hospitalization is required</li>
              <li>Costs are already high</li>
          
          </ul>
          <p className='hero-para2'>There is little focus on:</p>
          <ul className="points">
            
              <li>Early risk detection</li>
              <li>Preventive engagement</li>
              <li>Continuous health monitoring</li>
          
          </ul>
          

          <div className="solution-last-text">
            <span className="closer">Continuous health monitoring</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default WellnessCareProblem
