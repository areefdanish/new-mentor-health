import React from 'react'

const AiHeader = () => {
  return (
    <div>
      <main id="main">
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">MEET DEXA</p>
            <h1>
              The AI Intelligence Layer Behind Healthcare Infrastructure
            </h1>
            <p className="hero-para2">One AI layer to guide benefits, claims, access, cost, and care decisions.</p>
            
            <p className="hero-description">
              DEXA is Mentor’s AI healthcare infrastructure intelligence layer. It helps companies, employees, HR teams, finance leaders, providers, insurers, and claims teams understand healthcare benefits, choose the right rail, navigate care, manage claims, control cost, and take the next best action.
            </p>
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                  Ask Dexa
                </a>
              </span>
              
              <a className="btn" href="/design-your-plan">Design Your Benefit Plan</a>
            </div>
          </div>

          
        </section>
      </main>
    </div>
  )
}

export default AiHeader
