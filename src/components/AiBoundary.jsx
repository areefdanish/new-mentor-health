import React from 'react'

const AiBoundary = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              
              <h2>
                Clear Boundaries. Safer Healthcare Intelligence.
              </h2>
              <p className='hero-para2'>DEXA is built for guidance, navigation, and operational intelligence. It does not replace doctors, HR teams, insurers, claims officers, or formal approval workflows.</p>
              <p className='statement'>DEXA EXPLAINS, RECOMMENDS, ROUTES, AND ESCALATES WITHIN GOVERNED HEALTHCARE WORKFLOWS.</p>
            </div>
            {/* right side points */}
            <div>
                
              
          <ul className="points">
            
              <li>DEXA does not diagnose medical conditions.</li>
              <li>DEXA does not prescribe treatment or medicine.</li>
              <li>DEXA does not guarantee claim approval.</li>
              <li>DEXA does not expose unauthorized data.</li>
              <li>DEXA does not make final financial decisions without configured rules.</li>
              <li>DEXA escalates when human review is needed.</li>
          
          </ul>
          

          
        </div>
          </div>

        </section>
    </div>
  )
}

export default AiBoundary
