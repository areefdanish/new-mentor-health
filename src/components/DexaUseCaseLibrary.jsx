import React, { useState } from 'react';

const categories = [
  'All Modules',
  'Core Intelligence Layer',
  'Member and Patient Intelligence',
  'TPA, Claims, and Authorization Intelligence',
  'DEXA Bill Intelligence',
  'Provider Intelligence',
  'Payment and Finance Intelligence',
  'Corporate and Employer Intelligence',
  'Marketing and Marketplace Intelligence',
  'Risk and Governance Intelligence',
];

const modulesData = [
  // 1. Core Intelligence Layer (3)
  {
    category: 'Core Intelligence Layer',
    title: 'DEXA Knowledge and Policy Assistant',
    desc: 'Automate and guide the dexa knowledge and policy assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Core Intelligence Layer',
    title: 'DEXA Workflow Orchestration Layer',
    desc: 'Automate and guide the dexa workflow orchestration layer process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Core Intelligence Layer',
    title: 'DEXA Executive Command Center',
    desc: 'Aggregate critical action items for leadership across the organization.',
    outcome: 'Better leadership control',
  },

  // 2. Member and Patient Intelligence (10)
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Member and Patient Assistant',
    desc: 'Automate and guide the dexa member and patient assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Eligibility Assistant',
    desc: 'Check patient coverage, balances, and required documentation.',
    outcome: 'Faster eligibility decisions',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Treatment Discovery Assistant',
    desc: 'Automate and guide the dexa treatment discovery assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Treatment Cost Estimator',
    desc: 'Provide cost estimates for treatments based on network data.',
    outcome: 'Improve visibility',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Case History Upload and Hospital Estimate Assistant',
    desc: 'Automate and guide the dexa case history upload and hospital estimate assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Appointment and Booking Assistant',
    desc: 'Automate and guide the dexa appointment and booking assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Personalized Patient Recommendation Engine',
    desc: 'Automate and guide the dexa personalized patient recommendation engine process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Patient Retargeting Assistant',
    desc: 'Automate and guide the dexa patient retargeting assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Care Coordination Assistant',
    desc: 'Automate and guide the dexa care coordination assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Member and Patient Intelligence',
    title: 'DEXA Preventive Wellness Assistant',
    desc: 'Automate and guide the dexa preventive wellness assistant process.',
    outcome: 'Improve operational efficiency',
  },

  // 3. TPA, Claims, and Authorization Intelligence (7)
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA TPA Workflow Navigator',
    desc: 'Automate and guide the dexa tpa workflow navigator process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA Prior Authorization Assistant',
    desc: 'Automate and assist with prior authorization completeness and rules.',
    outcome: 'Better SLA control',
  },
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA Claims Adjudication Assistant',
    desc: 'Automate and guide the dexa claims adjudication assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA Claims Status Tracker',
    desc: 'Automate and guide the dexa claims status tracker process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA Reimbursement Support Assistant',
    desc: 'Automate and guide the dexa reimbursement support assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA Reimbursement Claim Validation Assistant',
    desc: 'Validate submitted claims against benchmarks and policies.',
    outcome: 'Lower reimbursement leakage',
  },
  {
    category: 'TPA, Claims, and Authorization Intelligence',
    title: 'DEXA Smart Deduction Explanation Engine',
    desc: 'Automate and guide the dexa smart deduction explanation engine process.',
    outcome: 'Improve operational efficiency',
  },

  // 4. DEXA Bill Intelligence (43)
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Provider Bill Scrutiny Assistant',
    desc: 'Analyze hospital bills to detect leakage, errors, and unbundling.',
    outcome: 'Cleaner claim submissions',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Rate Sheet Mismatch Detection',
    desc: 'Automate and guide the rate sheet mismatch detection process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'MOU Rate Validation',
    desc: 'Automate and guide the mou rate validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Package Rate Breach Detection',
    desc: 'Automate and guide the package rate breach detection process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Duplicate Billing Detection',
    desc: 'Automate and guide the duplicate billing detection process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Room Entitlement Mismatch',
    desc: 'Automate and guide the room entitlement mismatch process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Non Covered Item Detection',
    desc: 'Automate and guide the non covered item detection process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Unbundling Detection',
    desc: 'Automate and guide the unbundling detection process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Overcharging Against Market Benchmark',
    desc: 'Automate and guide the overcharging against market benchmark process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Medicine Price Validation',
    desc: 'Automate and guide the medicine price validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Diagnostic Rate Validation',
    desc: 'Automate and guide the diagnostic rate validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Consultation Fee Validation',
    desc: 'Automate and guide the consultation fee validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Length of Stay Validation',
    desc: 'Automate and guide the length of stay validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'ICU Charge Validation',
    desc: 'Automate and guide the icu charge validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Surgery and OT Charge Validation',
    desc: 'Automate and guide the surgery and ot charge validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Implant and High Value Item Validation',
    desc: 'Automate and guide the implant and high value item validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Discount Application Validation',
    desc: 'Automate and guide the discount application validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Tax and Regulatory Charge Validation',
    desc: 'Automate and guide the tax and regulatory charge validation process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Authorization Amount Versus Final Bill',
    desc: 'Automate and guide the authorization amount versus final bill process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Diagnosis and Billing Consistency',
    desc: 'Automate and guide the diagnosis and billing consistency process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'Missing Supporting Document Detection',
    desc: 'Automate and guide the missing supporting document detection process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Bill Upload Workflow',
    desc: 'Automate and guide the dexa bill upload workflow process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Bill Scrutiny Screen Language',
    desc: 'Automate and guide the dexa bill scrutiny screen language process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Discharge Bill Review Assistant',
    desc: 'Automate and guide the dexa discharge bill review assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Patient Payable Calculator',
    desc: 'Automate and guide the dexa patient payable calculator process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Provider Pre Submission Validator',
    desc: 'Automate and guide the dexa provider pre submission validator process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Exception Approval Assistant',
    desc: 'Automate and guide the dexa exception approval assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Contract Compliance Monitor',
    desc: 'Automate and guide the dexa contract compliance monitor process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Tariff Master Assistant',
    desc: 'Automate and guide the dexa tariff master assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Medical Necessity Checker',
    desc: 'Automate and guide the dexa medical necessity checker process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Provider Rate Negotiation Intelligence',
    desc: 'Automate and guide the dexa provider rate negotiation intelligence process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Claim Leakage Prevention Assistant',
    desc: 'Automate and guide the dexa claim leakage prevention assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'DEXA Bill Intelligence',
    title: 'DEXA Provider Portal Copilot',
    desc: 'Automate and guide the dexa provider portal copilot process.',
    outcome: 'Improve operational efficiency',
  },

  // 5. Provider Intelligence (11)
  {
    category: 'Provider Intelligence',
    title: 'DEXA Provider Network Coordinator',
    desc: 'Automate and guide the dexa provider network coordinator process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Provider Onboarding Assistant',
    desc: 'Automate and guide the dexa provider onboarding assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Provider Rate Comparison Intelligence',
    desc: 'Compare a providers rates against local averages.',
    outcome: 'Better provider performance',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Provider Performance Intelligence',
    desc: 'Automate and guide the dexa provider performance intelligence process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Package Builder for Providers',
    desc: 'Automate and guide the dexa package builder for providers process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Demand Intelligence for Providers',
    desc: 'Automate and guide the dexa demand intelligence for providers process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Provider Lead Management Assistant',
    desc: 'Automate and guide the dexa provider lead management assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Provider Offer Approval Assistant',
    desc: 'Automate and guide the dexa provider offer approval assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Rate Sheet Mapping Assistant',
    desc: 'Automate and guide the dexa rate sheet mapping assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Provider Intelligence',
    title: 'DEXA Service Catalog and Package Marketplace',
    desc: 'Automate and guide the dexa service catalog and package marketplace process.',
    outcome: 'Improve operational efficiency',
  },

  // 6. Payment and Finance Intelligence (4)
  {
    category: 'Payment and Finance Intelligence',
    title: 'DEXA POS Healthcare Payments Assistant',
    desc: 'Automate and guide the dexa pos healthcare payments assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Payment and Finance Intelligence',
    title: 'DEXA Finance and Settlement Assistant',
    desc: 'Automate and guide the dexa finance and settlement assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Payment and Finance Intelligence',
    title: 'DEXA Health Financing Assistant',
    desc: 'Automate and guide the dexa health financing assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Payment and Finance Intelligence',
    title: 'DEXA Provider Settlement Dispute Assistant',
    desc: 'Automate and guide the dexa provider settlement dispute assistant process.',
    outcome: 'Improve operational efficiency',
  },

  // 7. Corporate and Employer Intelligence (5)
  {
    category: 'Corporate and Employer Intelligence',
    title: 'DEXA Corporate Employee Benefits Assistant',
    desc: 'Automate and guide the dexa corporate employee benefits assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Corporate and Employer Intelligence',
    title: 'DEXA Corporate Health Intelligence',
    desc: 'Provide employers with insights into health utilization and cost drivers.',
    outcome: 'Better corporate visibility',
  },
  {
    category: 'Corporate and Employer Intelligence',
    title: 'DEXA Corporate Campaign Assistant',
    desc: 'Automate and guide the dexa corporate campaign assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Corporate and Employer Intelligence',
    title: 'DEXA Corporate Renewal Intelligence',
    desc: 'Automate and guide the dexa corporate renewal intelligence process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Corporate and Employer Intelligence',
    title: 'DEXA Benefit Exhaustion Alert',
    desc: 'Automate and guide the dexa benefit exhaustion alert process.',
    outcome: 'Improve operational efficiency',
  },

  // 8. Marketing and Marketplace Intelligence (4)
  {
    category: 'Marketing and Marketplace Intelligence',
    title: 'DEXA Provider Marketing Campaign Assistant',
    desc: 'Automate and guide the dexa provider marketing campaign assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Marketing and Marketplace Intelligence',
    title: 'DEXA Treatment Offer Marketplace',
    desc: 'Automate and guide the dexa treatment offer marketplace process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Marketing and Marketplace Intelligence',
    title: 'DEXA Push Marketing Nudges',
    desc: 'Automate and guide the dexa push marketing nudges process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Marketing and Marketplace Intelligence',
    title: 'DEXA Package Campaign Assistant',
    desc: 'Automate and guide the dexa package campaign assistant process.',
    outcome: 'Improve operational efficiency',
  },

  // 9. Risk and Governance Intelligence (6)
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Marketplace Conversion Tracking',
    desc: 'Automate and guide the dexa marketplace conversion tracking process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Risk, Fraud, Waste, and Abuse Analyst',
    desc: 'Automate and guide the dexa risk, fraud, waste, and abuse analyst process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Document Authenticity Risk Assistant',
    desc: 'Automate and guide the dexa document authenticity risk assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA SLA Command Assistant',
    desc: 'Automate and guide the dexa sla command assistant process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Authorization Expiry Monitor',
    desc: 'Automate and guide the dexa authorization expiry monitor process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Disease Trend Intelligence',
    desc: 'Automate and guide the dexa disease trend intelligence process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Provider Complaint Intelligence',
    desc: 'Automate and guide the dexa provider complaint intelligence process.',
    outcome: 'Improve operational efficiency',
  },
  {
    category: 'Risk and Governance Intelligence',
    title: 'DEXA Provider Availability Intelligence',
    desc: 'Automate and guide the dexa provider availability intelligence process.',
    outcome: 'Improve operational efficiency',
  },
];

const DexaUseCaseLibrary = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Modules');

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  // Filter logic: All Modules par saare, warna sirf selected category
  const filteredModules =
    selectedCategory === 'All Modules'
      ? modulesData
      : modulesData.filter((item) => item.category === selectedCategory);

  return (
    <section className="plate alt">
      <div className="dexa-lib-wrapper">
        {/* Top Heading */}
        <div className="dexa-lib-header">
          <h2>Complete Use Case Library</h2>
          <p className="hero-para2">
            Explore all 93 DEXA capabilities driving healthcare operations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="dexa-lib-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`dexa-lib-pill ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Filtered Cards Grid */}
        <div className="dexa-lib-grid">
          {filteredModules.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="dexa-lib-card"
              onMouseMove={handleMouseMove}
            >
              <span className="dexa-lib-cat">{item.category}</span>
              <h3>{item.title}</h3>
              <p className="dexa-lib-desc">{item.desc}</p>
              <span className="dexa-lib-outcome">{item.outcome}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DexaUseCaseLibrary;
