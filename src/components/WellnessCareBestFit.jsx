import React from 'react'

const WellnessCareBestFit = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">BEST FIT</p>
              <h2>
                Recommended <br /> for companies <br /> that:
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>Want to combine insurance with OPD and wellness value</li>
              <li>Want stronger employee engagement</li>
              <li>Want to reduce long-term healthcare costs</li>
              <li>Want measurable ROI from healthcare investment</li>
              <li>Want to shift from reactive to proactive care</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="closer">"This is not an add-on expense. This is long-term cost control."</span>
            <a href="/design-your-plan" className='btn register-btn'>Launch Wellness Program</a>
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default WellnessCareBestFit
