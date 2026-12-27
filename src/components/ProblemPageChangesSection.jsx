import React from 'react';

const ProblemPageChangesSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate alt">
      <div className="prob-change-wrapper">
        {/* Top Header */}
        <div className="prob-change-header">
          <p className="small-text">REALITY TO OUTCOME</p>
          <h2>
            What changes when the <br />
            system is finally connected
          </h2>
        </div>

        {/* 2 Comparison Cards Grid */}
        <div className="prob-change-grid">
          {/* Left Card: Before Mentor */}
          <div className="prob-change-card" onMouseMove={handleMouseMove}>
            <h3>Before Mentor</h3>
            <ul className="points prob-change-list">
              <li>Employees pay retail and wait</li>
              <li>HR manages chaos manually</li>
              <li>Finance funds blindly</li>
              <li>Providers chase clarity</li>
              <li>Claims teams clean up bad process</li>
            </ul>
          </div>

          {/* Right Card: With Mentor (Blue Gradient) */}
          <div
            className="prob-change-card prob-blue-card"
            onMouseMove={handleMouseMove}
          >
            <h3>With Mentor</h3>
            <ul className="points prob-change-list">
              <li>Employees access care with structure</li>
              <li>HR manages through one system</li>
              <li>Finance sees and controls spend</li>
              <li>Providers operate with less friction</li>
              <li>Claims move with governance and traceability</li>
            </ul>
          </div>
        </div>

        {/* Bottom Closer Text */}
        <p className="closer">
          One connected system improves the experience <br />
          for every stakeholder.
        </p>
      </div>
    </section>
  );
};

export default ProblemPageChangesSection;
