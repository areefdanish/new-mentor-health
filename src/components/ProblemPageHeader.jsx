import React from 'react'

const ProblemPageHeader = () => {
  return (
    <div>
      <main id="main">
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">THE HUMAN SIDE OF HEALTHCARE INFRASTRUCTURE</p>
            <h1>
              When Healthcare Breaks, Every Stakeholder Feels It.
            </h1>
            <p className="hero-para2">In most organizations, healthcare inefficiency does not hurt only one department. It affects employees, HR teams, finance leaders, hospitals, and insurers at the same time. Mentor brings these disconnected realities into one structured system.</p>
            
            <p className="hero-description">
              "One broken process creates stress for everyone. One connected system changes the experience for everyone."
            </p>
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                  See How Mentor Solves it
                </a>
              </span>
              <a className="btn" href="/demo">Request Live Demo</a>
              
            </div>
          </div>

          
        </section>
      </main>
    </div>
  )
}

export default ProblemPageHeader
