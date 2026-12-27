import React, { useState } from 'react';

const rolesData = [
  {
    id: 'employees',
    role: 'Employees',
    desc: 'DEXA helps employees understand benefits, coverage, limits, dependents, provider access, wallet balance, claim status, reimbursement steps, health credit eligibility, and wellness options.',
    questions: [
      'Am I covered for OPD?',
      'Is my family covered?',
      'Which hospital can I visit?',
      'Why is my claim on hold?',
      'How much wallet balance do I have?',
      'Can I use health credit for this treatment?',
    ],
  },
  {
    id: 'hr',
    role: 'HR',
    desc: 'DEXA helps HR reduce employee confusion, improve onboarding, explain benefits, manage repeated questions, understand claim issues, and move from firefighting to structured benefit governance.',
    questions: [
      'Which benefit questions are employees asking most?',
      'How do we explain this plan to employees?',
      'Which employees need onboarding support?',
      'Which rail reduces HR workload?',
      'What communication should we send?',
    ],
  },
  {
    id: 'finance',
    role: 'Finance',
    desc: 'DEXA helps finance teams monitor healthcare spend, evaluate wallet burn rates, forecast budget utilization, optimize tax efficiency, and prevent unbudgeted claim exposure.',
    questions: [
      'What is our current monthly wallet burn rate?',
      'Where is healthcare spend increasing fastest?',
      'How much budget remains for Q4?',
      'Which departments have highest utilization?',
      'How does self-funding compare to our current premium?',
    ],
  },
  {
    id: 'claims',
    role: 'Claims',
    desc: 'DEXA helps claims teams summarize claims, identify missing documents, detect duplicate risk, interpret policy rules, draft communication, and guide next actions.',
    questions: [
      'What is missing in this claim?',
      'Is this claim duplicate?',
      'What rule applies here?',
      'What should we ask the employee to submit?',
      'Can you summarize this claim?',
    ],
  },
  {
    id: 'providers',
    role: 'Providers',
    desc: 'DEXA helps hospitals, clinics, and labs verify patient eligibility in real time, confirm corporate tariff rates, validate treatment limits, and accelerate cashless approvals.',
    questions: [
      'Is this employee eligible for cashless admission?',
      'What is the approved corporate rate for this procedure?',
      'Does this policy cover diagnostic lab tests?',
      'How do we submit digital discharge documents?',
      'What is the settlement status for batch #402?',
    ],
  },
  {
    id: 'leadership',
    role: 'Leadership',
    desc: 'DEXA gives executives a unified view of workforce health governance, rail performance, vendor efficiency, and long-term cost predictability across the entire organization.',
    questions: [
      'How is our healthcare benefit model performing overall?',
      'Are we seeing measurable ROI from preventive wellness?',
      'What risks exist in our current benefit structure?',
      'Which rail mix fits our next expansion phase?',
      'How do our healthcare costs benchmark against industry?',
    ],
  },
];

const AiDifference = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentRole = rolesData[activeIndex];

  return (
    <section className="plate">
      <div className="ai-diff-wrapper">
        {/* Top Heading */}
        <div className="ai-diff-header">
          <h2>
            Different Users. One <br />
            Intelligence Layer.
          </h2>
        </div>

        {/* Main 2-Column Layout */}
        <div className="ai-diff-grid">
          {/* Left Side: 6 Role Tabs */}
          <div className="ai-diff-tabs">
            {rolesData.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`ai-diff-tab ${activeIndex === index ? 'active' : ''}`}
              >
                {item.role}
              </button>
            ))}
          </div>

          {/* Right Side: Detail Box */}
          <div className="ai-diff-panel" key={currentRole.id}>
            {/* Left half of panel: Role Description */}
            <div className="ai-diff-desc">
              <p>{currentRole.desc}</p>
            </div>

            {/* Right half of panel: Suggested Questions */}
            <div className="ai-diff-questions">
              <span className="ai-diff-q-label">SUGGESTED QUESTIONS</span>
              <ul className="ai-diff-q-list">
                {currentRole.questions.map((question, idx) => (
                  <li key={idx}>{question}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiDifference;
