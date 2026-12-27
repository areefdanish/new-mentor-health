import React from 'react';

const ZeroBudgetWorks = () => {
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
          <p className="small-text">HOW ZERO BUDGET ACCESS WORKS</p>
          <h2>A simple enablement model</h2>
        </div>

        <div className="parent">
          {/* Existing Classes: .steps aur .boxes.stop */}
          <div className="steps">
            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>1</b>
              <h3>Employer onboards employees onto Mentor platform</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>2</b>
              <h3>Employees receive access to the Mentor app</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>3</b>
              <h3>Employees browse network providers with corporate pricing</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>4</b>
              <h3>Employees top up their personal digital health wallet</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>5</b>
              <h3>Services are accessed at negotiated rates across network</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>6</b>
              <h3>Cashless or wallet-based payments are used at providers</h3>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>7</b>
              <h3>Employees and families save significantly on healthcare spend</h3>
            </div>
          </div>

          {/* Neeche wala Key Behavior Box (Unique Classes) */}
          <div className="zb-behavior-box" onMouseMove={handleMouseMove}>
            <h3>Key Behavior</h3>
            <div className="zb-pills-row">
              <span className="zb-pill">Employer does not fund</span>
              <span className="zb-pill">Employee controls usage</span>
              <span className="zb-pill">System delivers structured access</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ZeroBudgetWorks;
