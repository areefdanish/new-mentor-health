import React from 'react'

const InsuranceRailsHeader = () => {
  return (
    <div>
      <main id="main">
            {/* HERO */}
            <section className="hero window" id="hero">
                <div className="hero-text">
                    <p className="small-text insurance-small-text">INSURANCE RAIL MODULE</p>
                    <h1>
                       Insurance Without <br /> Brokers Control <br /> Without Compromise.
                    </h1>
                    <p className='statement lines'>
                        <span>UPLOAD YOUR EMPLOYEE DATA.</span>
                        <span>STRUCTURE YOUR BENEFITS.</span>
                        <span>COMPARE INSURERS AND TAKAFUL PROVIDERS IN REAL TIME.</span>
                        <span>SELECT COVERAGE BASED ON ACTUAL COST, RISK, AND UTILIZATION.</span>
                        <span>NOT BROKER RECOMMENDATIONS.</span>
                    </p>
                    
                    <div className="hero-btns">
                        <span className="magnetic" id="magnet">
                            <a className="insruance btn blue " href="#story">
                                Estimate Insurance Premium
                            </a>
                        </span>
                        <a className="insurance btn" href="/demo">Request Formal Quote</a>
                        
                    </div>
                </div>
                <div className="trusted-text">
                    <p className='small-text'>TRUSTED BY LEADING INSURANCE AND TAKAFUL PROVIDERS</p>
                    <h1 className='trusted-heading'>Access multiple insurers without <br />  intermediaries. One platform. Full visibility.</h1>
                </div>
                
            </section>
        </main>
    </div>
  )
}

export default InsuranceRailsHeader
