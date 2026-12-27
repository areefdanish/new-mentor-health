import React from 'react'

const WalletWorksSection = () => {
  const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
};
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
            <p className='small-text'>HOW IT WORKS</p>
            <h2>From Budget Allocation <br /> to Real-Time Control</h2>
            <p className='.hero-para2'>Healthcare funding becomes structured, visible, and actively managed through a governed wallet system <br /> powered by Mentor TPA.</p>
            <p className='hero-description'>From allocation to real-time control in a structured system</p>
        </div>
        <div  className='parent'>
            <div className="steps">
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                    <b>1</b>
                    <span className='small-text'>STEP 01</span>
                    <h3>Upload Workforce Data</h3>
                    <p>Employer uploads employee census. Population is segmented for structured allocation.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>2</b>
                  <span className='small-text'>STEP 02</span>
                  <h3>Define Benefit Structure</h3>
                  <p>Set limits across OPD, IPD, pharmacy, and diagnostics. Policies are embedded into the system.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>3</b>
                  <span className='small-text'>STEP 03</span>
                  <h3>Fund and Top Up Wallet</h3>
                  <p>Allocate budget into a centralized corporate wallet. Top up anytime based on utilization.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>4</b>
                  <span className='small-text'>STEP 04</span>
                  <h3>Enable Cashless Access</h3>
                  <p>Employees access services through Mentor TPA network. No reimbursement cycles. No delays.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>5</b>
                  <span>STEP 05</span>
                  <h3>Corporate Rates Apply</h3>
                  <p>Pre-negotiated provider pricing is applied automatically. You avoid inflated retail billing.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>6</b>
                  <span className='small-text'>STEP 06</span>
                  <h3>Real-Time <br /> Limit Validation</h3>
                  <p>Eligibility and limits are checked instantly at provider level. No manual approvals required.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>7</b>
                  <span className='small-text'>STEP 07</span>
                  <h3>Full Visibility <br /> and Tracking</h3>
                  <p>Every bill is captured and visible. Real-time utilization is available on employer dashboard.</p>
                </div>
            </div>
                <p className='closer'>You don’t fund blindly. You control how every rupee is spent.</p>
                
        </div>
      </section>
    </div>
  )
}

export default WalletWorksSection
