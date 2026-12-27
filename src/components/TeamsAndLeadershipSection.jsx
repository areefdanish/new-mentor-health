import React from 'react';

const hrBenefitsList = [
  {
    id: 1,
    title: 'One platform instead of multiple vendors',
    description: 'No fragmentation across providers, TPAs, and insurers.',
  },
  {
    id: 2,
    title: 'One login across the entire system',
    description: 'Single access for HR and employees. No switching portals.',
  },
  {
    id: 3,
    title: 'Automated claim processing',
    description: 'No manual follow ups. No email based workflows.',
  },
  {
    id: 4,
    title: 'Real time approvals and tracking',
    description: 'Full visibility from request to settlement.',
  },
  {
    id: 5,
    title: 'Reduced employee complaint cycles',
    description: 'Clear processes reduce confusion and escalations.',
  },
  {
    id: 6,
    title: 'Transparent policy visibility',
    description: 'Employees know limits, usage, and eligibility in real time.',
  },
  {
    id: 7,
    title: 'Built in engagement and prevention tools',
    description: 'Not just treatment. Continuous health management.',
  },
];

const leadershipBenefitsList = [
  {
    id: 1,
    title: 'Adaptive benefit structures across all models',
    description: 'Designed for no budget, pool funded, insurance, and hybrid environments',
  },
  {
    id: 2,
    title: 'Liquidity control through wallet based pools',
    description: 'Track usage in real time and control fund burn',
  },
  {
    id: 3,
    title: 'Transparent insurer comparison',
    description: 'No broker dependency, better pricing decisions',
  },
  {
    id: 4,
    title: 'No locked contracts or forced bundles',
    description: 'Full flexibility to scale or restructure',
  },
  {
    id: 5,
    title: 'Real time spend visibility across all categories',
    description: 'OPD, IPD, pharmacy, credit, all in one system',
  },
  {
    id: 6,
    title: 'AI driven burn rate forecasting',
    description: 'Predict future exposure before it becomes cost',
  },
  {
    id: 7,
    title: 'Measurable financial exposure tracking',
    description: 'Know risk position at all times',
  },
];

const TeamsAndLeadershipSection = () => {
  return (
    <>
      {/* 1. FIRST SECTION: WHY HR TEAMS PREFER MENTOR */}
      <section className="hr-benefits-section">
        <div className="section-container">
          <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              <p className="small-text">WHY HR TEAMS PREFER MENTOR</p>
              <h2>
                Operational Simplicity<br />
                For HR
              </h2>
              <p className="section-subtitle">
                HR teams need control and clarity, not vendor coordination.
              </p>
              <p className="hr-quote-text">
                "HR manages people.<br />
                The platform manages complexity."
              </p>
            </div>

            {/* Right Side 7 Rows List */}
            <ul className="benefits-rows-list">
              {hrBenefitsList.map((item) => (
                <li className="benefit-single-row" key={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. SECOND SECTION: WHY CEOS AND CFOS APPROVE */}
      <section className="leadership-governance-section">
        <div className="section-container">
          <div className="two-column-layout">
            {/* Left Side Heading */}
            <div className="left-heading-column">
              <p className="small-text">WHY CEOS AND CFOS APPROVE</p>
              <h2>Governance and Financial Discipline</h2>
              <p className="section-subtitle">
                Leadership needs visibility, control, and predictable outcomes.
              </p>
            </div>

            {/* Right Side 7 Rows List */}
            <ul className="benefits-rows-list">
              {leadershipBenefitsList.map((item) => (
                <li className="benefit-single-row" key={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom 5 Executive Bento Cards */}
          <div className="executive-cards-grid">
            {/* Card 1: Governance Adaptive */}
            <div className="executive-card card-four-columns">
              <div className="card-top-tags">
                <span>GOVERNANCE</span>
                <span>ADAPTIVE</span>
              </div>
              <div className="live-status-badge">
                <i className="green-pulse-dot"></i> LIVE AUDIT ACTIVE
              </div>
              <div className="card-bottom-content">
                <span className="small-gray-label">EXECUTIVE INSIGHTS</span>
                <h3>Adaptive benefit structures across all models</h3>
                <span className="small-gray-label">DATA SOURCE</span>
                <p className="white-text">Consolidated Real-time</p>
              </div>
            </div>

            {/* Card 2: Intelligent Routing Engine */}
            <div className="executive-card card-five-columns">
              <div className="routing-card-header">
                <span className="white-bold-label">INTELLIGENT ROUTING ENGINE</span>
                <div className="live-status-badge">
                  <i className="green-pulse-dot"></i> ACTIVE AI
                </div>
              </div>

              <div className="routing-meters-wrapper">
                <div className="single-meter-row">
                  <span className="meter-name">SELF-FUNDED</span>
                  <div className="meter-track">
                    <div className="meter-fill" style={{ width: '85%' }}></div>
                  </div>
                  <span className="meter-percentage">85%</span>
                </div>

                <div className="single-meter-row">
                  <span className="meter-name">HYBRID OPT</span>
                  <div className="meter-track">
                    <div className="meter-fill" style={{ width: '92%' }}></div>
                  </div>
                  <span className="meter-percentage">92%</span>
                </div>

                <div className="single-meter-row">
                  <span className="meter-name">FULL INSURED</span>
                  <div className="meter-track">
                    <div className="meter-fill" style={{ width: '40%' }}></div>
                  </div>
                  <span className="meter-percentage">40%</span>
                </div>
              </div>
            </div>

            {/* Card 3: Tax Efficiency */}
            <div className="executive-card card-three-columns">
              <span className="small-gray-label">TAX EFFICIENCY</span>
              <div className="card-bottom-content">
                <p className="big-percentage-number">+24.8%</p>
                <p className="gray-subtext">Optimized Savings</p>
              </div>
            </div>

            {/* Card 4: Compliance Guaranteed */}
            <div className="executive-card card-six-columns">
              <span className="small-gray-label">COMPLIANCE GUARANTEED</span>
              <h3>100% regulatory alignment active</h3>
            </div>

            {/* Card 5: Scale Flex */}
            <div className="executive-card card-six-columns">
              <span className="small-gray-label">SCALE FLEX</span>
              <h3>Instant liability re-routing enabled</h3>
            </div>
          </div>

          {/* Bottom Closer Lines */}
          <p className="leadership-closing-statement">
            Infrastructure creates control.<br />
            Control creates measurable savings.<br />
            Savings create strategic advantage.
          </p>
        </div>
      </section>
    </>
  );
};

export default TeamsAndLeadershipSection;
