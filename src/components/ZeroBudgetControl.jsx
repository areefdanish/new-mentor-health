import React from 'react'

const ZeroBudgetControl = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">EMPLOYER CONTROL & VISIBILITY</p>
              <h2>
                Privacy for <br /> employees. <br /> Insights for <br /> employers.
              </h2>
              
            </div>
            {/* right side points */}
            <div>
                
              <p className='hero-para2'>Employers do not see individual employee medical data.</p>
                <p className='hero-para2'>But they gain structured insights:</p>
          <ul className="points">
            
              <li>Total employee healthcare usage</li>
              <li>Category-level spend trends</li>
              <li>Utilization patterns across services</li>
          
          </ul>
          <p className='hero-para2'>This allows future planning without compromising privacy.</p>

          <div className="solution-last-text">
            <span className="closer">You enable access today.
You plan benefits tomorrow with data.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default ZeroBudgetControl
