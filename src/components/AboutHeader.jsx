import React from 'react'

const AboutHeader = () => {
  return (
    <div>
      <main id="main">
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">ABOUT MENTOR GLOBAL</p>
            <h1>
              Built to Power the New Global Health Fintech Economy
            </h1>
            <p className="hero-para2">Mentor Global is a health fintech infrastructure holding company building the rails where healthcare, insurance, fintech, AI, and company operating systems connect, scale, and create trust across markets.</p>
            
            <p className="hero-description">
              We build the infrastructure that helps companies launch, operate, automate, insure, finance, govern, and scale across global health fintech ecosystems.
            </p>
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                    Explore Our Infrastructure
                </a>
              </span>
              <a className="btn" href="/demo">Partner With Us</a>
              
            </div>
          </div>

          
        </section>
      </main>
    </div>
  )
}

export default AboutHeader
