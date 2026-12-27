import React from 'react'

const ProblemPageReality = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">REALITY CHECK</p>
              <h1>
                This is not just a benefits problem. It is a human operations problem.
              </h1>
             
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>An employee delays treatment.</li>
              <li>HR gets flooded with approvals.</li>
              <li>Finance loses visibility.</li>
              <li>Hospitals chase payments.</li>
              <li>Insurers struggle with claims noise.</li>
          
          </ul>
          <p className='hero-para2'>Everyone touches the same broken system. No one sees the full picture.</p>

          <div className="solution-last-text">
            <span className="closer">Mentor was built to solve this across the entire healthcare journey.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ProblemPageReality
