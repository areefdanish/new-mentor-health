import React, { useState } from 'react';

const storiesData = [
  {
    id: 'employee',
    tab: 'Employee',
    perspective: 'THE EMPLOYEE PERSPECTIVE',
    headline: 'The employee does not experience policy. The employee experiences delay, confusion, and cost.',
    problemIntro: 'An employee feels pain, needs consultation, lab work, medicine, or hospitalization, but does not know:',
    problems: [
      'where to go',
      'what is covered',
      'whether approval is needed',
      'how much must be paid upfront',
      'when reimbursement will come',
    ],
    problemNote: 'In many cases, the employee delays care, borrows money, or pays retail pricing in panic.',
    feelsLike: '“Healthcare becomes stress. Not support.”',
    solutionIntro: 'Mentor gives the employee one connected experience:',
    solutions: [
      'access to 15,000 plus doctors',
      'teleconsultation and OPD support',
      'discounted lab and pharmacy access',
      'cashless network access where applicable',
      'wallet, reimbursement, insurance, or credit based usage depending on employer structure',
      'app-based claim submission and tracking',
      'preventive and wellness engagement before the issue becomes severe',
    ],
    solutionNote: '',
    rails: [
      'INSURANCE RAIL',
      'WALLET-BASED POOL',
      'REIMBURSEMENT RAIL',
      'ZERO BUDGET ACCESS',
      'HEALTH CREDIT',
      'WELLNESS & PREVENTIVE',
    ],
    outcome: 'Outcome: The employee gets access, clarity, and dignity.',
  },
  {
    id: 'hr',
    tab: 'HR Manager',
    perspective: 'THE HR MANAGER PERSPECTIVE',
    headline: 'HR wants to support employees. Instead, HR gets buried in process.',
    problemIntro: 'HR teams end up coordinating healthcare through:',
    problems: [
      'emails',
      'WhatsApp threads',
      'insurer follow-ups',
      'reimbursement approvals',
      'exception handling',
      'employee complaints',
      'policy confusion',
    ],
    problemNote: 'What should be a benefit becomes an operational burden.',
    feelsLike: '“HR becomes claims desk, complaint desk, and coordination desk.”',
    solutionIntro: 'Mentor gives HR one control environment:',
    solutions: [
      'employee onboarding and eligibility setup',
      'structured benefit design',
      'approval workflows',
      'digital claim management',
      'reimbursement tracking',
      'wallet visibility',
      'summarized workforce-level reporting',
      'preventive engagement programs',
      'privacy-safe visibility without exposing personal medical details',
    ],
    solutionNote: 'HR can run the process internally or let Mentor manage it under defined rules.',
    rails: [
      'REIMBURSEMENT RAIL',
      'INSURANCE RAIL',
      'WALLET-BASED POOL',
      'WELLNESS & PREVENTIVE',
      'HEALTH CREDIT',
    ],
    outcome: 'Outcome: HR stops chasing healthcare and starts governing it.',
  },
  {
    id: 'finance',
    tab: 'Finance Leader',
    perspective: 'THE FINANCE LEADER PERSPECTIVE',
    headline: 'Finance is asked to fund healthcare. But rarely gets real control over it.',
    problemIntro: 'Finance sees rising premiums, unpredictable reimbursements, manual claims, budget leakages, and fragmented reporting. What finance usually does not get:',
    problems: [
      'real-time spend visibility',
      'category-level trend analysis',
      'burn control',
      'risk forecasting',
      'comparison of models',
      'clear link between cost and outcome',
    ],
    problemNote: '',
    feelsLike: '“Money goes out. Insight does not come back.”',
    solutionIntro: 'Mentor turns healthcare into a financial control system:',
    solutions: [
      'compare structures before committing',
      'control pool utilization in real time',
      'digitize reimbursement',
      'assign credit lines with governed exposure',
      'track access without funding in zero-budget models',
      'measure preventive activity and long-term trend impact',
      'view summarized dashboards by category, trend, and model',
    ],
    solutionNote: '',
    rails: [
      'WALLET-BASED POOL',
      'INSURANCE RAIL',
      'REIMBURSEMENT RAIL',
      'HEALTH CREDIT',
      'ZERO BUDGET ACCESS',
      'WELLNESS & PREVENTIVE',
    ],
    outcome: 'Outcome: Finance moves from reactive spend to governed healthcare architecture.',
  },
  {
    id: 'provider',
    tab: 'Hospital or Provider',
    perspective: 'THE HOSPITAL OR PROVIDER PERSPECTIVE',
    headline: 'Providers want to treat patients. Instead, they often get trapped in verification, billing friction, and delayed payment.',
    problemIntro: 'Hospitals and healthcare providers deal with:',
    problems: [
      'unclear eligibility',
      'manual approval loops',
      'billing disputes',
      'reimbursement delays',
      'retail pricing chaos',
      'disconnected corporate access models',
    ],
    problemNote: 'This affects patient experience and provider cash flow.',
    feelsLike: '“Treatment slows down because administration gets in the way.”',
    solutionIntro: 'Mentor connects provider experience into the same infrastructure:',
    solutions: [
      'real-time eligibility where applicable',
      'cashless or governed access pathways',
      'POS and wallet linked transactions',
      'negotiated corporate pricing',
      'structured claims and reimbursement flows',
      'credit-based deferred settlement models where allowed',
      'lower confusion at the point of care',
    ],
    solutionNote: '',
    rails: [
      'INSURANCE RAIL',
      'WALLET-BASED POOL',
      'REIMBURSEMENT RAIL',
      'HEALTH CREDIT',
      'ZERO BUDGET ACCESS',
    ],
    outcome: 'Outcome: Providers deliver care with less friction and better payment clarity.',
  },
  {
    id: 'claims',
    tab: 'Insurance or Claims Team',
    perspective: 'THE INSURANCE OR CLAIMS TEAM PERSPECTIVE',
    headline: 'Manual claims environments create noise, duplication, delay, and distrust.',
    problemIntro: 'Claims teams often face:',
    problems: [
      'incomplete documents',
      'duplicate submissions',
      'inconsistent policy enforcement',
      'weak audit trail',
      'delayed reimbursement cycles',
      'manual review fatigue',
    ],
    problemNote: '',
    feelsLike: '“Too much effort is spent sorting bad process instead of managing real claims.”',
    solutionIntro: 'Mentor structures the claims layer with:',
    solutions: [
      'digital claim submission',
      'document capture',
      'AI-assisted validation against defined rules',
      'approval logs',
      'audit trail',
      'payout tracking',
      'employer-managed or mentor-managed workflows',
    ],
    solutionNote: '',
    rails: [
      'REIMBURSEMENT RAIL',
      'INSURANCE RAIL',
      'HEALTH CREDIT',
    ],
    outcome: 'Outcome: Claims move from manual handling to governed processing.',
  },
];

const HumanStoriesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = storiesData[activeIndex];

  return (
    <section className="plate">
      <div className="ai-diff-wrapper">
        {/* Top Heading */}
        <div className="hs-header">
          <p className="small-text">HUMAN STORIES</p>
          <h2>
            One connected system. <br />
            Personal impact for everyone.
          </h2>
        </div>

        {/* 2-Column Layout (Reusing ai-diff classes) */}
        <div className="ai-diff-grid">
          {/* Left Sticky Role Tabs */}
          <div className="ai-diff-tabs hs-sticky-tabs">
            {storiesData.map((item, index) => (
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

          {/* Right Detailed Perspective Panel */}
          <div className="hs-panel" key={current.id}>
            <span className="hs-eyebrow">{current.perspective}</span>
            <h3 className="hs-headline">{current.headline}</h3>

            {/* Inside 2 Columns: THE PROBLEM vs HOW MENTOR SOLVES IT */}
            <div className="hs-inner-grid">
              {/* Left Column: THE PROBLEM */}
              <div className="hs-col">
                <span className="hs-col-label">THE PROBLEM</span>
                <p className="hs-intro">{current.problemIntro}</p>

                <ul className="points hs-list">
                  {current.problems.map((prob, idx) => (
                    <li key={idx}>{prob}</li>
                  ))}
                </ul>

                {current.problemNote && (
                  <p className="hs-note">{current.problemNote}</p>
                )}

                <div className="hs-quote-box">
                  <span className="hs-col-label">WHAT THIS FEELS LIKE</span>
                  <blockquote className="hs-quote">{current.feelsLike}</blockquote>
                </div>
              </div>

              {/* Right Column: HOW MENTOR SOLVES IT */}
              <div className="hs-col">
                <span className="hs-col-label">HOW MENTOR SOLVES IT</span>
                <p className="hs-intro">{current.solutionIntro}</p>

                <ul className="points hs-list">
                  {current.solutions.map((sol, idx) => (
                    <li key={idx}>{sol}</li>
                  ))}
                </ul>

                {current.solutionNote && (
                  <p className="hs-note">{current.solutionNote}</p>
                )}

                <div className="hs-rails-box">
                  <span className="hs-col-label">RAILS INVOLVED</span>
                  <div className="hs-rails-pills">
                    {current.rails.map((rail, idx) => (
                      <span key={idx} className="hs-rail-pill">
                        {rail}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="hs-outcome">{current.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HumanStoriesSection;
