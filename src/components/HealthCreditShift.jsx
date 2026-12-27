import React from 'react';

const HealthCreditShift = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="shift-section">
      <div className="shift-wrapper">
        <div className="shift-grid hc-shift-align">
          {/* Left Side Content */}
          <div className="hc-left-box">
            <p className="small-text">THE SHIFT</p>
            <h2 className="shift-title">
              From reimbursement delays to instant access with deferred payment
            </h2>
            <p className="shift-main-para">With Mentor, reimbursement evolves.</p>
          </div>

          {/* Right Side 2 Comparison Boxes & Bottom Lines */}
          <div className="shift-right">
            <div className="hc-compare-cards">
              {/* Left Dark Card */}
              <div className="hc-compare-card" onMouseMove={handleMouseMove}>
                <span className="hc-card-label">Instead of:</span>
                <strong>Pay first → Claim later</strong>
              </div>

              {/* Right Blue Card */}
              <div className="hc-compare-card hc-blue-card" onMouseMove={handleMouseMove}>
                <span className="hc-card-label blue-text">You enable:</span>
                <strong>
                  Access first <br />→ Pay later
                </strong>
              </div>
            </div>

            <p className="hc-sub-line">Employees receive treatment immediately.</p>
            <p className="hc-sub-line">Employers settle within a defined cycle.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthCreditShift;
