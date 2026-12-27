import React from 'react'

const ReimbursementWorkSection = () => {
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
          <p className='small-text'>HOW DIGITAL REIMBURSEMENT WORKS</p>
          <h2>A fully structured, end-to-end digital flow</h2>
        </div>

        <div className='parent'>
          {/* Upar wale 7 Step Boxes */}
          <div className="steps">
            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>1</b>
              <h3>Employer uploads employee data and defines benefit structure</h3>
              <p>Set limits by category or manage reimbursements case by case</p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>2</b>
              <h3>Employees access healthcare through flexible options</h3>
              <p>Use panel hospitals at corporate rates or visit any provider</p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>3</b>
              <h3>Claims are submitted digitally through the app</h3>
              <p>Bills, prescriptions, and documents uploaded instantly</p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>4</b>
              <h3>AI validates claims against defined rules</h3>
              <p>Eligibility, limits, duplication, and treatment matching</p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>5</b>
              <h3>Claims are routed through defined workflows</h3>
              <p>Employer approval or Mentor-managed validation</p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>6</b>
              <h3>Wallet is funded and reimbursement is processed</h3>
              <p>Employer can top-up wallets individually or in bulk</p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>7</b>
              <h3>Employees receive funds in their wallet</h3>
              <p>Use within network, withdraw, or retain for future use</p>
            </div>
          </div>

          {/* Neeche wale 2 Bade Flexibility Boxes */}
          <div className="reimb-flex-grid">
            {/* Box 1 */}
            <div className="reimb-flex-card" onMouseMove={handleMouseMove}>
              <h3>Usage Flexibility Built In</h3>
              <ul className="reimb-flex-list">
                <li>Panel hospitals offer corporate discounted rates through Mentor network</li>
                <li>Non-panel hospitals supported through claim submission</li>
                <li>Employees can also top up their own wallet for additional usage</li>
              </ul>
            </div>

            {/* Box 2 */}
            <div className="reimb-flex-card" onMouseMove={handleMouseMove}>
              <h3>Payment Flexibility</h3>
              <ul className="reimb-flex-list">
                <li>Bulk wallet disbursement to employees</li>
                <li>Employer-managed payouts or Mentor-executed payouts</li>
                <li>Settlement through wallet, bank transfer, or payroll</li>
              </ul>
            </div>
          </div>

          {/* Bottom Closer Text */}
          <p className='closer'>
            No emails. No spreadsheets. No delays. <br />
            Just a controlled reimbursement system.
          </p>
        </div>
      </section>
    </div>
  )
}

export default ReimbursementWorkSection
