import React, { useState } from 'react';

const cyclePhases = [
  {
    id: 'request',
    tabLabel: 'REQUEST',
    phaseHeading: 'REQUEST PHASE',
    text: 'Hospital uploads discharge bill of PKR 120,000.',
  },
  {
    id: 'context',
    tabLabel: 'CONTEXT',
    phaseHeading: 'CONTEXT PHASE',
    text: 'Patient has PKR 300,000 limit. Hospital is on panel.',
  },
  {
    id: 'rules',
    tabLabel: 'RULES',
    phaseHeading: 'RULES PHASE',
    text: 'MOU rate for procedure is PKR 90,000. CBC charged at PKR 2,000, MOU says PKR 1,200.',
  },
  {
    id: 'action',
    tabLabel: 'ACTION',
    phaseHeading: 'ACTION PHASE',
    text: 'Calculate payable: PKR 90,000. Deduct PKR 30,000. Notify finance.',
  },
  {
    id: 'audit',
    tabLabel: 'AUDIT',
    phaseHeading: 'AUDIT PHASE',
    text: 'Log decision logic, timestamp, and deduction reasons for TPA review.',
  },
];

const DexaIntelligence = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPhase = cyclePhases[activeIndex];

  return (
    <section className="plate">
      <div className="dexa-cycle-wrapper">
        {/* Top Heading */}
        <div className="dexa-cycle-header">
          <h2>The DEXA Intelligence Cycle</h2>
          <p className="hero-para2">
            Every action goes through a deterministic intelligence cycle to ensure
            100% compliance.
          </p>
        </div>

        {/* Main 2-Column Interactive Grid */}
        <div className="dexa-cycle-grid">
          {/* Left Side: 5 Phase Tabs */}
          <div className="dexa-cycle-tabs">
            {cyclePhases.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`dexa-cycle-tab ${activeIndex === index ? 'active' : ''}`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>

          {/* Right Side: Phase Output Box */}
          <div className="dexa-cycle-panel" key={currentPhase.id}>
            <span className="dexa-cycle-label">{currentPhase.phaseHeading}</span>
            <h3 className="dexa-cycle-text">{currentPhase.text}</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DexaIntelligence;
