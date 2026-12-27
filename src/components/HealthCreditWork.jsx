import React from 'react'

const HealthCreditWork = () => {
    const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };
  return (
    <div>
      <section className="plate">
        <div className="sec-head">
          <p className="small-text">HOW HEALTH CREDIT WORKS</p>
          <h2 className='shift-title'>A structured “treat now, pay later” system</h2>
        </div>

        <div className="parent">
          
          <div className="steps">
            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>1</b>
              <h3>Employer completes KYC and eligibility assessment</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>2</b>
              <h3>Credit limit is assigned based on employer profile and risk</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>3</b>
              <h3>Employer uploads employee data and defines benefit structure</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>4</b>
              <h3>Employee visits a Mentor network provider</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>5</b>
              <h3>Cashless access is granted instantly</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>6</b>
              <h3>Treatment is completed at corporate negotiated rates</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>7</b>
              <h3>Invoice is generated and sent to employer</h3>
            </div>
            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>8</b>
              <h3>Employer settles within 15, 30, or 45 days</h3>
            </div>
          </div>

          
          <div className="zb-behavior-box" onMouseMove={handleMouseMove}>
            <h3>Core Behavior</h3>
            <div className="zb-pills-row">
              <span className="zb-pill">Employer does not pay upfront</span>
              <span className="zb-pill">Employer does not look capital upfront</span>
              <span className="zb-pill">System manages exposure and tracking</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HealthCreditWork
