import React from 'react';

const DexaReimbursement = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate">
      <div className="reimb-gov-wrapper">
        <div className="two-column-layout reimb-gov-grid">
          {/* Left Column: Heading, Description & Steps List */}
          <div>
            <h2>
              Reimbursement <br />
              Claims, Finally <br />
              Governed
            </h2>

            <p className="reimb-gov-lead">
              Patients submit bills. TPAs manually review. Employers ask
              questions. Insurers challenge amounts. Finance delays payment.
              Patients get frustrated. DEXA brings discipline into the
              reimbursement journey.
            </p>

            <ul className="points">
              <li>Employee uploads claim</li>
              <li>DEXA reads documents</li>
              <li>Checks eligibility</li>
              <li>Checks missing documents</li>
              <li>Compares panel rates</li>
              <li>Benchmarks non-panel rates</li>
              <li>Calculates payable</li>
              <li>Explains deductions</li>
              <li>Sends finance instruction</li>
            </ul>
          </div>

          {/* Right Column: Example Case Card */}
          <div className="reimb-case-sticky">
            <div className="reimb-case-card" onMouseMove={handleMouseMove}>
              <h3>Example Case</h3>

              <div className="reimb-case-rows">
                <div className="reimb-case-row">
                  <span>Claim submitted:</span>
                  <b>PKR 350,000</b>
                </div>

                <div className="reimb-case-row">
                  <span>Panel benchmark:</span>
                  <b>PKR 210,000 – 250,000</b>
                </div>

                <div className="reimb-case-row">
                  <span>Recommended payable:</span>
                  <b>PKR 240,000</b>
                </div>

                <div className="reimb-case-row">
                  <span>Deduction:</span>
                  <b>PKR 110,000</b>
                </div>
              </div>

              <p className="reimb-case-reason">
                Reason: Non-panel provider above approved benchmark range.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DexaReimbursement;
