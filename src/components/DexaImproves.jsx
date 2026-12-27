import React, { useState } from 'react';

const stakeholdersData = [
  {
    id: 'patients',
    tab: 'Patients',
    heading: 'For Patients',
    items: [
      'Benefit clarity',
      'Provider guidance',
      'Claims visibility',
      'Treatment discovery',
      'Cost estimates',
      'Deduction explanations',
      'Booking support',
    ],
  },
  {
    id: 'hr',
    tab: 'HR',
    heading: 'For HR',
    items: [
      'Employee support',
      'Utilization reporting',
      'Complaint tracking',
      'Preventive campaigns',
      'Renewal insights',
      'Benefit exhaustion alerts',
    ],
  },
  {
    id: 'providers',
    tab: 'Providers',
    heading: 'For Providers',
    items: [
      'Eligibility checks',
      'Authorization guidance',
      'Bill validation',
      'Claims status',
      'Payment tracking',
      'Rate comparison',
      'Package builder',
      'Lead management',
    ],
  },
  {
    id: 'tpa',
    tab: 'TPA',
    heading: 'For TPA',
    items: [
      'Workflow routing',
      'Claims support',
      'Authorization support',
      'SLA monitoring',
      'Bill scrutiny',
      'Reimbursement validation',
    ],
  },
  {
    id: 'insurers',
    tab: 'Insurers',
    heading: 'For Insurers',
    items: [
      'Claims discipline',
      'Prior authorization structure',
      'Reimbursement benchmarking',
      'Fraud signals',
      'Leakage prevention',
      'Audit visibility',
    ],
  },
  {
    id: 'finance',
    tab: 'Finance',
    heading: 'For Finance',
    items: [
      'Validated payable amount',
      'Provider settlement',
      'Reimbursement payout instruction',
      'Corporate receivable tracking',
      'POS settlement visibility',
      'Reconciliation support',
    ],
  },
  {
    id: 'leadership',
    tab: 'Leadership',
    heading: 'For Leadership',
    items: [
      'Executive command center',
      'Risk alerts',
      'Performance dashboards',
      'Pricing dashboards',
      'Corporate dashboards',
      'Provider dashboards',
      'SLA dashboards',
    ],
  },
];

const DexaImproves = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stakeholdersData[activeIndex];

  return (
    <section className="plate">
      <div className="ai-diff-wrapper">
        {/* Top Heading */}
        <div className="ai-diff-header">
          <h2>
            What DEXA Gives <br />
            Every Stakeholder
          </h2>
        </div>

        {/* 2-Column Layout (Reusing existing ai-diff classes) */}
        <div className="ai-diff-grid">
          {/* Left Side: 7 Stakeholder Tabs */}
          <div className="ai-diff-tabs">
            {stakeholdersData.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`ai-diff-tab ${activeIndex === index ? 'active' : ''}`}
              >
                {item.tab}
              </button>
            ))}
          </div>

          {/* Right Side: Single-Column Panel */}
          <div className="dexa-imp-panel" key={current.id}>
            <h3 className="dexa-imp-title">{current.heading}</h3>
            <ul className="points dexa-imp-list">
              {current.items.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DexaImproves;
