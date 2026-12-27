import React from 'react'

const AiHealthCare = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              
              <h2>
               Healthcare Decisions Should Not Start With Guesswork
              </h2>
                <p className='hero-para2'>Healthcare is not failing because people do not care.</p>
                <p className='hero-description'>It fails because employees, HR, finance, providers, insurers, and claims teams are often working from different information.</p>
            </div>
            {/* right side points */}
            <div>
                
              
          <p className='statement'>ONE TEAM SEES COST.</p>
          <p className='statement'>ONE TEAM SEES CLAIMS.</p>
          <p className='statement'>ONE TEAM SEES CONFUSION.</p>
          <p className='statement'>ONE TEAM SEES DELAYED CARE.</p>
          <p className='statement'>ONE TEAM SEES PROVIDER FRICTION.</p>
          
          <p className='hero-para2'>DEXA connects these signals into one intelligence layer.</p>
            <p className='hero-description'>It helps every user understand the right structure, the right rule, the right pathway, and the right next action.</p>

        </div>
          </div>
        </section>
        <div className="sec-close">ASK A BETTER QUESTION. GET A BETTER HEALTHCARE STRUCTURE.</div>
    </div>
  )
}

export default AiHealthCare
