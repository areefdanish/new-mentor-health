import React from 'react';

const AiWorkflowSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="plate">
      <div className="ai-wf-wrapper">
        {/* Top 2-Column Section */}
        <div className="two-column-layout ai-wf-top-grid">
          {/* Left Column */}
          <div>
            <h2>
              AI That <br />
              Understands the <br />
              Workflow, Not <br />
              Just the Prompt
            </h2>

            <p className="ai-wf-lead">
              Most AI tools can generate language. DEXA is designed to work
              inside healthcare operations.
            </p>

            <p className="ai-wf-body">
              It understands benefit structures, policy rules, claims logic,
              provider networks, wallet usage, and escalation workflows.
            </p>
            <ul className="points ai-wf-caps-list">
              <li>BUILT ON HEALTHCARE INFRASTRUCTURE</li>
              <li>WORKS ACROSS ALL SIX RAILS</li>
              <li>CONNECTED TO GOVERNED DATA LAYERS</li>
              <li>SUPPORTS EXPLANATION AND ACTION</li>
              <li>DESIGNED FOR ENTERPRISE USE</li>
              <li>BUILT FOR FUTURE AUTONOMOUS OPERATIONS</li>
            </ul>
          </div>

          {/* Right Column */}
          <div>
            <h2>
              DEXA Thinks <br />
              Through Data, Rules, <br />
              Context, and Action
            </h2>

            <p className="ai-wf-lead">
              DEXA is not built to answer from memory. It is designed to work
              through approved knowledge, user context, configured rules, and
              defined workflows.
            </p>


            <p className="ai-wf-statement">
              USEFUL. DEFENSIBLE. BUILT FOR ACTION.
            </p>
          </div>
        </div>

        {/* Bottom 4 Steps Cards */}
        <div className="ai-wf-steps-area">
          <div className="steps">
            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>1</b>
              <span className="small-text">STEP 1</span>
              <h3>Understand the User</h3>
              <p>
                DEXA identifies whether the user is an employee, HR manager,
                finance leader, provider, claims officer, insurer, or company
                decision-maker.
              </p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>2</b>
              <span className="small-text">STEP 2</span>
              <h3>Understand the Context</h3>
              <p>
                DEXA considers benefit structure, active rails, eligibility,
                claims status, wallet balance, provider access, budget
                preference, and operational pain points.
              </p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>3</b>
              <span className="small-text">STEP 3</span>
              <h3>Apply the Rules</h3>
              <p>
                DEXA uses configured rules for eligibility, limits, claims,
                reimbursement, wallet usage, health credit, wellness, and
                escalation.
              </p>
            </div>

            <div className="boxes stop" onMouseMove={handleMouseMove}>
              <b>4</b>
              <span className="small-text">STEP 4</span>
              <h3>Recommend the Next Step</h3>
              <p>
                DEXA guides the user toward the correct action, whether that
                means choosing a rail, finding a provider, submitting a claim,
                uploading a document, checking coverage, booking a demo, or
                escalating to a human team.
              </p>
            </div>
          </div>

          <p className="ai-wf-footer-tagline">
            INTELLIGENCE IS USEFUL ONLY WHEN IT LEADS TO ACTION.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AiWorkflowSection;
