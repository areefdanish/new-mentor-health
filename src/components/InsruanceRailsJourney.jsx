import React from 'react'

const InsruanceRailsJourney = () => {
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
            <p className='small-text'>INSURANCE RAIL JOURNEY</p>
            <h2>From Company Data <br /> to Locked Quote</h2>
            <p className='.hero-para2'>A structured insurance workflow that replaces broker chasing, email chaos, and hidden margin layers with one governed decision path.</p>
        </div>
        <div  className='parent'>
            <div className="flow">
                <span>LEAD</span>
                <i>→</i>
                <span>MARKET</span>
                <i>→</i>
                <span>BENEFITS</span>
                <i>→</i>
                <span>CENSUS</span>
                <i>→</i>
                <span>ADD-ONS</span>
                <i>→</i>
                <span>BORL</span>
                <i>→</i>
                <span>ESTIMATE</span>
                <i>→</i>
                <span>COMMERCIAL</span>
                <i>→</i>
            </div>
            <div className="steps">
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                    <b>1</b>
                    <span className='small-text'>STEP 01</span>
                    <h3>Lead Capture</h3>
                    <p>Official company email only. No Gmail or Yahoo. The system filters retail accounts and starts the journey with verified corporate intent.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>2</b>
                  <span className='small-text'>STEP 02</span>
                  <h3>Market selection</h3>
                  <p>Choose conventional insurance or Takaful. Compare all insurers at once, or restrict the journey to a selected panel.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>3</b>
                  <span className='small-text'>STEP 03</span>
                  <h3>Benefit structure</h3>
                  <p>Define the structure before you see the quote. Select Plan A through F, custom plans, hospitalization limits, room rent, maternity, and PEC percentage.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>4</b>
                  <span className='small-text'>STEP 04</span>
                  <h3>Census input</h3>
                  <p>Upload employee data through Excel or use the manual row editor. The system derives age bands, normalizes records, and prepares the file for quotation.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>5</b>
                  <span>STEP 06</span>
                  <h3>Claims & quotation</h3>
                  <p>Parse claim ratio, IBNR, and loss ratio. Benchmark the submission against your current quote so pricing is based on real exposure, not assumptions.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>6</b>
                  <span className='small-text'>STEP 06</span>
                  <h3>Add-on inputs</h3>
                  <p>Activate extensions like telemedicine, IPD pool, and OPD pool. Every additional layer is shown transparently, including the 15% admin markup.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>7</b>
                  <span className='small-text'>STEP 07</span>
                  <h3>BORL authorisation</h3>
                  <p>Complete Broker on Record Letter approval digitally with stamp and letterhead, or download, sign, and upload manually.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>8</b>
                  <span className='small-text'>STEP 08</span>
                  <h3>Pricing output</h3>
                  <p>Get the final premium or contribution with full breakdown. View pricing per life, per employee, and overall annual cost.</p>
                </div>
                <div className="boxes stop" onMouseMove={handleMouseMove}>
                  <b>9</b>
                  <span className='small-text'>STEP 09</span>
                  <h3>Commercial path</h3>
                  <p>Choose whether Mentor negotiates on your behalf or whether you proceed with a specific insurer directly.</p>
                </div>
            </div>
                <p className='closer'>You do not move from broker conversations to blind commitment.You move through a structured insurance decision workflow.</p>
                <div className="closer-btns">
                  <a href="/calcultor-insurance" className='btn register-btn'>Estimate Insurance Premium</a>
                  <a href="/quote" className='btn request-btn'>Request Formal Quote</a>
                </div>
        </div>
      </section>
    </div>
  )
}

export default InsruanceRailsJourney
