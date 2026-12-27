import React from 'react'

const InsuranceBestFit = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">THE PROBLEM</p>
              <h2>
                Why Traditional <br /> Insurance Fails
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li>You want to offer employer-funded healthcare</li>
              <li>You need predictable annual cost exposure</li>
              <li>Your workforce requires structured hospitalization cover</li>
              <li>You prefer fixed premium models over variable spend</li>
              <li>You want clear, comparable insurer options</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="closer">"If your needs go beyond hospitalization, Mentor helps you combine insurance with OPD, pharmacy, and wallet-based benefits into one structured model."</span>
            <a href="/design-your-plan" className='btn register-btn'>Design Your Plan</a>
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default InsuranceBestFit
