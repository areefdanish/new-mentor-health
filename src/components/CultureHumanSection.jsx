import React from 'react';

const leftComparisons = [
  { ai: 'AI helps us move faster.', human: 'People provide judgment.' },
  { ai: 'AI helps us analyze deeper.', human: 'People provide ethics.' },
  { ai: 'AI helps us automate repetitive work.', human: 'People own accountability.' },
  { ai: 'AI helps us scale execution.', human: 'People preserve trust.' },
];

const aiTags = [
  'Research faster',
  'Write cleaner',
  'Document better',
  'Analyze deeper',
  'Automate repetitive work',
  'Improve client service',
  'Support decisions',
  'Detect gaps earlier',
  'Create better reports',
  'Build smarter workflows',
  'Reduce manual dependency',
  'Improve execution quality',
];

const CultureHumanSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate alt">
      <div className="cult-hum-wrapper">
        {/* Left Column: AI First. Human Responsibility. */}
        <div className="cult-hum-left">
          <p className="small-text">AI FIRST EXECUTION</p>
          <h2>
            AI First. Human <br />
            Responsibility.
          </h2>
          <p className="cult-hum-lead">
            At Mentor Global, AI first does not mean human last.
          </p>

          <div className="cult-hum-rows">
            {leftComparisons.map((item, idx) => (
              <div key={idx} className="cult-hum-row">
                <span>{item.ai}</span>
                <b>{item.human}</b>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Tags + 2 Intelligence Cards + Execution Layer Bar */}
        <div className="cult-hum-right">
          <span className="cult-hum-label">WHAT AI FIRST MEANS AT MENTOR GLOBAL</span>

          <div className="cult-hum-pills">
            {aiTags.map((tag, idx) => (
              <span key={idx} className="cult-hum-pill">
                {tag}
              </span>
            ))}
          </div>

          {/* 2 Comparison Cards */}
          <div className="cult-hum-cards">
            {/* Dark Card: Human Intelligence */}
            <div className="cult-hum-card" onMouseMove={handleMouseMove}>
              <span className="cult-hum-card-tag">HUMAN INTELLIGENCE</span>
              <ul className="points cult-hum-list">
                <li>Judgment</li>
                <li>Ethics</li>
                <li>Empathy</li>
                <li>Leadership</li>
                <li>Accountability</li>
              </ul>
            </div>

            {/* Blue Card: Artificial Intelligence */}
            <div
              className="cult-hum-card cult-hum-blue"
              onMouseMove={handleMouseMove}
            >
              <span className="cult-hum-card-tag blue-tag">
                ARTIFICIAL INTELLIGENCE
              </span>
              <ul className="points cult-hum-list">
                <li>Speed</li>
                <li>Analysis</li>
                <li>Automation</li>
                <li>Documentation</li>
                <li>Pattern detection</li>
              </ul>
            </div>
          </div>

          
          <div className="cult-hum-footer-bar">
            EXECUTION LAYER · <b>Mentor Execution System</b>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureHumanSection;
