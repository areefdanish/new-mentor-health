import React from 'react'
import Hero3D from './Hero3D'

const SolutionHeader = () => {
  return (
    <div>
      <Hero3D/>
      <main id="main">
            {/* HERO */}
            <section className="hero window" >
                <div className="hero-text">
                    <p className="small-text">THE SIX RAILS</p>
                    <h1>
                        One Infrastructure. <br /> Six Strategic Rails.
                    </h1>
                    <p className="hero-para2">Each rail solves a specific problem. Together, they give you complete control over healthcare.</p>
                    <p className="hero-para2">
                        From insurance to wallet-based pools, from reimbursement <br /> governance to preventive care and health credit, everything <br /> operates within one system.
                    </p>
                    <p className="hero-para1">
                        ONE PLATFORM. SIX RAILS. ONE CONNECTED HEALTHCARE EXPERIENCE.
                    </p>
                    <div className="hero-btns">
                        <span className="magnetic" id="magnet">
                            <a className="btn blue" href="#story">
                                Design Your Benefit Plan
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

export default SolutionHeader
