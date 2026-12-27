import React from 'react';

const ReimbursementOperationSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="plate alt">
      <div className="op-model-wrapper">
        {/* Top Header */}
        <div className="op-model-header">
          <p className="small-text">OPERATIONAL MODELS</p>
          <h2>
            Choose how you want <br />
            reimbursement to be managed
          </h2>
          <p className="hero-para2">The same infrastructure. Two ways to operate.</p>
        </div>

        {/* Middle 2 Cards Grid */}
        <div className="op-model-grid">
          {/* Left Card: Employer Managed Model */}
          <div className="op-model-card" onMouseMove={handleMouseMove}>
            <h3>Employer Managed Model</h3>
            <p>Your HR team reviews and approves claims.</p>
            <p>You define policies, control approvals, and manage payouts.</p>
            <p className="op-model-highlight">
              Best for organizations that want internal control with digital support.
            </p>
          </div>

          {/* Right Card: Mentor TPA Managed Model (Blue Gradient) */}
          <div className="op-model-card blue-card" onMouseMove={handleMouseMove}>
            <h3>Mentor TPA Managed Model</h3>
            <p>Mentor handles validation, processing, and policy enforcement.</p>
            <p>You retain visibility without operational burden.</p>
            <p className="op-model-highlight">
              Best for organizations that want efficiency, consistency, and scale.
            </p>
          </div>
        </div>

        {/* Bottom Full-Width Box: Common Across Both Models */}
        <div className="op-common-box" onMouseMove={handleMouseMove}>
          <h3>Common Across Both Models</h3>
          <div className="op-pills-row">
            <span className="op-pill">Employer defines benefit structure</span>
            <span className="op-pill">AI validates claims</span>
            <span className="op-pill">Wallet manages disbursement</span>
            <span className="op-pill">Real-time dashboards available</span>
          </div>
        </div>

        {/* Bottom Tagline */}
        <p className="op-bottom-tagline">
          CONTROL REMAINS WITH YOU. EXECUTION BECOMES EFFORTLESS.
        </p>
      </div>
    </section>
  );
};

export default ReimbursementOperationSection;
