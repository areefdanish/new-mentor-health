import React from 'react'

const CultureMentor = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE MENTOR WAY</p>
              <h2>
                A New Operating System for How We Think, Build, Serve, and Grow
              </h2>
              <p className='hero-para2'>Mentor Global is building more than a company.</p>
              <p className='hero-description'>We are building a culture where clients receive value, employees experience growth, and AI becomes part of how we execute with speed, clarity, discipline, and responsibility.</p>
              
            </div>
            {/* right side points */}
            <div>
          <p className='hero-para2'>This is how Mentor Global will scale.</p>
          <ul className="points">
            
              <li>Clear in purpose.</li>
              <li>Strong in action.</li>
              <li>AI first in execution</li>
              <li>Human at the core.</li>
              <li>Built to last.</li>
          
          </ul>
          
          
        </div>
          </div>

        </section>
    </div>
  )
}

export default CultureMentor
