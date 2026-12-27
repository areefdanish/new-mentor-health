import React from 'react'

const AiFeatures = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <h2>
               It Does Not Start With Features. It Starts With Context.
              </h2>
              <p className='hero-para2'>DEXA does not recommend blindly. It first understands the context behind the healthcare decision.</p>
              <p className='hero-description'>It looks at workforce size, benefit goals, current healthcare structure, funding preference, claim burden, employee access needs, governance gaps, and future growth.</p>
            </div>
            {/* right side points */}
            <div>
                
              
              <p className="small-text">STRATEGIC LOGIC</p>
          <p className='closer'>Better inputs create better recommendations.</p>
            <ul className='chips-row'>
                <li>SIZE</li>
                <li>MODEL</li>
                <li>BUDGET</li>
                <li>
PAIN</li>
                <li>CLAIMS</li>
                <li>NETWORK</li>
                <li>FUNDING</li>
                <li>RISK</li>
                <li>WELLNESS</li>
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

export default AiFeatures
