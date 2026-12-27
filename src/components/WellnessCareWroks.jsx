import React from 'react'

const WellnessCareWroks = () => {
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
          <p className="small-text">HOW PREVENTIVE CARE WORKS</p>
          <h2>A structured health optimization flow</h2>
        </div>

        <div className="parent">
          {/* Existing Classes: .steps aur .boxes.stop */}
          <div className="steps">
            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>1</b>
              <h3>Employees onboard onto Mentor platform
</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>2</b>
              <h3>Baseline health risk assessments are conducted
</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>3</b>
              <h3>Risk profiles are created at individual and group level

</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>4</b>
              <h3>Employees engage through telemedicine, OPD, and wellness programs

</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>5</b>
              <h3>Early-stage issues are identified and managed
</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>6</b>
              <h3>Continuous engagement improves health behavior
</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>7</b>
              <h3>Long-term risk exposure is reduced</h3>
            </div>
          </div>

          {/* Neeche wala Key Behavior Box (Unique Classes) */}
          <div className="zb-behavior-box" onMouseMove={handleMouseMove}>
            <h3>Key Outcome</h3>
            <p className='closer'>
                Less hospitalization. <br />
                Lower long-term cost. <br />
                Healthier workforce.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WellnessCareWroks
