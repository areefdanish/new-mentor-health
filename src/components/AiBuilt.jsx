import React, { useState, useEffect } from 'react';

const scenariosData = [
  {
    id: 1,
    tag: "1 · ORGANIZATIONAL STRUCTURE",
    question: "We have 850 employees, rising reimbursements, and no cost visibility.",
    intro:
      "Based on your workforce size, reimbursement pain, employee confusion, and need for cost visibility, your strongest starting structure may be:",
    recommendation: "Reimbursement Rail with Wallet-Based Pool Management.",
    bullets: [
      "Manual reimbursement creates HR workload and employee frustration.",
      "Wallet-based pool management can convert healthcare spend into controlled utilization.",
      "Employer gains real-time visibility across every rupee spent.",
      "Structured rules eliminate manual approval bottlenecks.",
    ],
  },
  {
    id: 2,
    tag: "2 · EMPLOYEE GUIDANCE",
    question: "Employees keep asking HR what is covered.",
    intro:
      "To reduce HR workload and improve employee clarity, DEXA can be deployed as the primary guidance layer for:",
    recommendation: "Insurance Rail and Zero Budget Access Navigation.",
    bullets: [
      "DEXA interprets policy documents to answer coverage questions instantly.",
      "Zero Budget Access helps employees find discounted care without HR intervention.",
      "Automated onboarding guides employees through their specific benefits.",
      "Reduces repetitive queries by up to 70%.",
    ],
  },
  {
    id: 3,
    tag: "3 · CAPITAL OPTIMIZATION",
    question: "Finance wants control but does not want to lock all capital into premium.",
    intro:
      "For finance teams seeking balance between risk and capital control, DEXA recommends a hybrid model:",
    recommendation: "Self-funded Wallet Pool with Stop-Loss Insurance Rail.",
    bullets: [
      "Keep capital within the company instead of paying high upfront premiums.",
      "Use Wallet-Based Pool Management for predictable OPD and pharmacy spend.",
      "Deploy Insurance Rail only for catastrophic IPD risk.",
      "Real-time visibility into burn rates and pool health.",
    ],
  },
  {
    id: 4,
    tag: "4 · CARE ACCESS",
    question: "Employees want access to care without paying everything upfront.",
    intro:
      "To provide immediate cashless access while maintaining corporate financial governance, DEXA suggests:",
    recommendation: "Health Credit + Cashless Panel Access.",
    bullets: [
      "Employees access treatment immediately across 300+ network hospitals.",
      "Governed credit limits prevent unexpected employer exposure.",
      "Automated payroll recovery or corporate settlement cycles.",
      "Zero out-of-pocket friction for urgent medical needs.",
    ],
  },
  {
    id: 5,
    tag: "5 · OPERATIONAL EFFICIENCY",
    question: "Claims are delayed because documents are incomplete.",
    intro:
      "To eliminate claim bottlenecks and speed up validation cycles, DEXA activates automated intelligence across:",
    recommendation: "AI-Governed Reimbursement & Digital Claims Rail.",
    bullets: [
      "Instant OCR scanning checks receipts and prescriptions at submission.",
      "Real-time alerts notify employees of missing documents immediately.",
      "Automated policy checks prevent duplicate or ineligible claims.",
      "Cuts claim turnaround times from weeks to hours.",
    ],
  },
];

const AiBuilt = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);

  const currentScenario = scenariosData[activeIndex];

  // Typing animation effect jab bhi koi naya card select ho
  useEffect(() => {
    setTypedLength(0);
    const fullText = currentScenario.intro;
    let count = 0;

    const timer = setInterval(() => {
      count += 3;
      if (count >= fullText.length) {
        setTypedLength(fullText.length);
        clearInterval(timer);
      } else {
        setTypedLength(count);
      }
    }, 18);

    return () => clearInterval(timer);
  }, [activeIndex, currentScenario.intro]);

  const isTyping = typedLength < currentScenario.intro.length;

  return (
    <section className="plate alt">
      <div className="ai-built-wrapper">
        {/* Top Heading */}
        <div className="ai-built-header">
          <h2>
            See DEXA Think Through a <br />
            Real Healthcare Scenario
          </h2>
          <p className="hero-para2">
            DEXA is designed to work through guided context, not static answers.
          </p>
        </div>

        {/* Main 2-Column Interactive Grid */}
        <div className="ai-built-grid">
          {/* Left Side: 5 Clickable Scenario Cards */}
          <div className="ai-built-tabs">
            {scenariosData.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`ai-built-tab ${activeIndex === index ? "active" : ""}`}
              >
                <span className="ai-built-tag">{item.tag}</span>
                <p className="ai-built-question">{item.question}</p>
              </button>
            ))}
          </div>

          {/* Right Side: Live DEXA Response Panel */}
          <div className="ai-built-response-card">
            <span className="ai-built-response-label">DEXA RESPONSE</span>

            <p className="ai-built-intro">
              {currentScenario.intro.slice(0, typedLength)}
              {isTyping && <span className="ai-built-cursor">|</span>}
            </p>

            {/* Typing complete hone par recommendation aur points show honge */}
            <div className={`ai-built-details ${!isTyping ? "show" : ""}`}>
              <h3 className="ai-built-rec">{currentScenario.recommendation}</h3>

              <ul className="ai-built-list">
                {currentScenario.bullets.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom 3 Action Buttons */}
        <div className="ai-built-buttons">
          <a href="/design-your-plan" className="btn register-btn">
            Design Benefit Plan
          </a>
          <a href="/calculator-insurance" className="btn">
            Run Cost and Savings Calculator
          </a>
          <a href="/demo" className="btn">
            Request Live Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default AiBuilt;
