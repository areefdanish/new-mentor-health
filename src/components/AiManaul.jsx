import React from 'react';

const AiManaual = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const featureTags = [
    "FASTER BENEFIT DESIGN",
    "SMARTER RAIL SELECTION",
    "BETTER EMPLOYEE GUIDANCE",
    "LOWER HR WORKLOAD",
    "CLEANER CLAIMS PROCESSING",
    "MORE VISIBLE COST DRIVERS",
    "STRONGER PROVIDER COORDINATION",
    "MORE GOVERNED OPERATIONS",
  ];

  return (
    <section className="plate alt">
      <div className="ai-man-wrapper">
        {/* Left Side Content */}
        <div className="ai-man-left">
          <h2>
            From Manual <br />
            Interpretation to <br />
            Decision-Ready <br />
            Intelligence
          </h2>

          <p className="ai-man-desc">
            This is what happens when intelligence is embedded into healthcare
            infrastructure. We turn complex variables into clear, actionable
            outcomes.
          </p>

          <div className="ai-man-tags">
            {featureTags.map((tag, index) => (
              <span key={index} className="ai-man-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side Cards */}
        <div className="ai-man-right">
          {/* Top 2 Comparison Cards */}
          <div className="ai-man-top-cards">
            {/* Dark Card */}
            <div className="ai-man-card" onMouseMove={handleMouseMove}>
              <span className="ai-man-label">MANUAL INTERPRETATION</span>
              <strong className="ai-man-big-text">
                48-72 <br />
                Hours
              </strong>
            </div>

            {/* Blue Gradient Card */}
            <div
              className="ai-man-card ai-man-blue-card"
              onMouseMove={handleMouseMove}
            >
              <span className="ai-man-label blue-label">
                DEXA INTELLIGENCE LAYER
              </span>
              <strong className="ai-man-big-text">Real-time</strong>
            </div>
          </div>

          {/* Bottom Full-Width Efficiency Card */}
          <div
            className="ai-man-card ai-man-bottom-card"
            onMouseMove={handleMouseMove}
          >
            <span className="ai-man-label">EFFICIENCY GAIN</span>
            <h3 className="ai-man-gain-title">94% Faster Decisioning</h3>
            <span className="ai-man-protocol">DECISION-READY PROTOCOL</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiManaual;
