import React from 'react'

const DexaUseCasesHeader = () => {
  return (
    <div>
      <main id="main">
        <section className="hero window" id="hero">
          <div className="hero-text">
            <p className="small-text">DEXA USE CASES</p>
            <h1>
              Healthcare Operating Intelligence Across Every Workflow
            </h1>
            <p className="hero-para2">DEXA sits inside Mentor Healthcare to guide patients, providers, TPAs, insurers, corporates, claims teams, finance teams, and leadership toward the next governed action.</p>
            
            <p className="hero-description">
              It understands requests, pulls context, applies rules, validates documents, compares rates, detects leakage, routes work, explains decisions, monitors SLAs, and records audit trails.
            </p>
            <div className="hero-btns">
              <span className="magnetic" id="magnet">
                <a className="btn blue" href="#story">
                  Explore Use Cases
                </a>
              </span>
              <a className="btn" href="/demo">Run a Live Example</a>
              
            </div>
          </div>

          <ul className='chips-row'>
            <li>PATIENTS</li>
            <li>PROVIDERS</li>
            <li>CORPORATES</li>
            <li>TPAS</li>
            <li>INSURERS</li>
            
            <li>CLAIMS</li>
            <li>FINANCE</li>
            <li>LEADERSHIP</li>
            <li>POS</li>
            <li>BILLS</li>
            <li>AUTHORIZATIONS</li>
            <li>PAYMENTS</li>
            <li>CAMPAIGNS</li>
          </ul>
        </section>
      </main>
    </div>
  )
}

export default DexaUseCasesHeader
