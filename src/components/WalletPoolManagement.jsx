import React from 'react'

const WalletPoolManagement = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">WHY POOL MANAGEMENT</p>
              <h2>
                Annual <br /> Premiums Lock Capital. Pools <br /> Unlock Control.
              </h2>
              
            </div>
            {/* right side points */}
            <div>
          
          <ul className="points">
            
              <li className='hero-description'>For large organizations, healthcare spend is significant.</li>
              <li>Annual premium models lock capital upfront, with limited control over how funds are used.</li>
              <li>Wallet-based pool management keeps funds flexible, visible, and actively controlled.s</li>
              <li>You decide where the money goes, how it is used, and what remains.</li>
          
          </ul>
          
          <div className="solution-last-text">
            <span className="statement">HEALTHCARE FUNDING SHOULD BE MANAGED. NOT PRE-COMMITTED.</span>
            
          </div>
        </div>
          </div>

        </section>
    </div>
  )
}

export default WalletPoolManagement
