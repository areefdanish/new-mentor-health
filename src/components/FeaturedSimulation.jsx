import React from 'react';

const simulationsData = [
  {
    id: 'exec',
    title: 'EXECUTIVE COMMAND CENTER',
    subtitle: 'Better leadership control',
  },
  {
    id: 'eligibility',
    title: 'ELIGIBILITY ASSISTANT',
    subtitle: 'Faster eligibility decisions',
  },
  {
    id: 'estimator',
    title: 'TREATMENT COST ESTIMATOR',
    subtitle: 'Improve visibility',
  },
  {
    id: 'prior-auth',
    title: 'PRIOR AUTHORIZATION ASSISTANT',
    subtitle: 'Better SLA control',
  },
  {
    id: 'reimbursement',
    title: 'REIMBURSEMENT CLAIM VALIDATION ASSISTANT',
    subtitle: 'Lower reimbursement leakage',
  },
  {
    id: 'scrutiny',
    title: 'PROVIDER BILL SCRUTINY ASSISTANT',
    subtitle: 'Cleaner claim submissions',
  },
  {
    id: 'rate-comp',
    title: 'PROVIDER RATE COMPARISON INTELLIGENCE',
    subtitle: 'Better provider performance',
  },
  {
    id: 'corp-health',
    title: 'CORPORATE HEALTH INTELLIGENCE',
    subtitle: 'Better corporate visibility',
  },
];

const fixedThinkingSteps = [
  'Reading request...',
  'Pulling context...',
  'Applying rules...',
  'Comparing rates...',
  'Detecting exceptions...',
  'Recommending action...',
  'Creating audit trail...',
];

const FeaturedSimulations = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate">
      <div className="dexa-sim-wrapper">
        {/* Top Heading */}
        <div className="dexa-sim-header">
          <h2>Featured Live Simulations</h2>
          <p className="hero-para2">
            Watch DEXA process real-time healthcare workflows step-by-step.
          </p>
        </div>

        {/* 8 Uniform Dark Cards Grid */}
        <div className="dexa-sim-grid">
          {simulationsData.map((item) => (
            <div
              key={item.id}
              onMouseMove={handleMouseMove}
              className="dexa-sim-card"
            >
              <h3>{item.title}</h3>
              <span className="dexa-sim-sub">{item.subtitle}</span>
            </div>
          ))}
        </div>

        {/* Bottom Console Box */}
        <div className="dexa-sim-console">
          <span className="dexa-sim-label">INPUT</span>
          <h3 className="dexa-sim-input-text">What needs my attention today?</h3>

          <span className="dexa-sim-label">DEXA THINKING PROCESS</span>
          <div className="dexa-sim-steps">
            {fixedThinkingSteps.map((step, idx) => (
              <span key={idx} className="dexa-sim-step-pill visible">
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSimulations;
