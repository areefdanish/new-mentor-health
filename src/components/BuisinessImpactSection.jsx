import React, { useState } from 'react';

const corporateModels = [
  {
    id: 0,
    tabTitle: 'No Budget Organizations',
    strategyTitle: 'Zero Employer Exposure',
    description: 'Enable employee healthcare access without financial commitment.',
    targetResult: '100% Employee Access',
    link: '/calculator-quick',
  },
  {
    id: 1,
    tabTitle: 'Manual Reimbursement',
    strategyTitle: '10 to 15 percent Cost Leakage Reduction',
    description: 'Eliminate inefficiencies. Cut administrative burden significantly.',
    targetResult: '50% Admin Saving',
    link: '/calculator-quick',
  },
  {
    id: 2,
    tabTitle: 'Pool-Funded Models',
    strategyTitle: '20 to 30 percent Fund Efficiency Gain',
    description: 'Maximize utilization. Gain real-time control over spend.',
    targetResult: 'Real-time Liquidity',
    link: '/calculator-quick',
  },
  {
    id: 3,
    tabTitle: 'Insurance-Led Models',
    strategyTitle: '15 to 20 percent Premium Optimization',
    description: 'Select better. Negotiate smarter. Remove hidden inefficiencies.',
    targetResult: 'Transparent Selection',
    link: '/calculator-quick',
  },
  {
    id: 4,
    tabTitle: 'Hybrid and Large Enterprises',
    strategyTitle: '20 to 25 percent Total Cost Optimization',
    description: 'Unify systems. Enforce governance. Optimize at scale.',
    targetResult: 'Unified Governance',
    link: '/calculator-quick',
  },
];

const BusinessImpactSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentModel = corporateModels[activeIndex];

  return (
    <section className="impact-section" id="calculators">
      <div className="impact-container">
        {/* Top Heading */}
        <div className="impact-header">
          <p className="small-text">BUSINESS IMPACT</p>
          <h2>Real Financial Outcomes Across Corporate Models</h2>
          <p className="impact-lead">One infrastructure. Measurable impact across every model.</p>
        </div>

        {/* Left Tabs + Right Detail Card */}
        <div className="impact-grid">
          {/* Left Side: 5 Model Tabs */}
          <div className="impact-tabs" role="tablist" aria-label="Corporate models">
            {corporateModels.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={activeIndex === idx ? 'impact-tab active' : 'impact-tab'}
                onClick={() => setActiveIndex(idx)}
              >
                {item.tabTitle}
              </button>
            ))}
          </div>

          {/* Right Side: Active Model Strategy Card */}
          <div className="impact-panel" role="tabpanel" key={currentModel.id}>
            <span className="impact-cap">MODEL STRATEGY</span>
            <h3>{currentModel.strategyTitle}</h3>
            <p className="impact-desc">{currentModel.description}</p>

            <div className="impact-result-box">
              <div>
                <span className="impact-cap">TARGET RESULT</span>
                <b>{currentModel.targetResult}</b>
              </div>

              <a className="impact-btn" href={currentModel.link}>
                Run Cost &amp; Savings Calculator
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessImpactSection;
