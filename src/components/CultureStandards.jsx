import React from 'react';

const CultureStandards = () => {
  return (
    <section className="plate alt">
      <div className="cult-std-wrapper">
        {/* Top Header */}
        <div className="cult-std-header">
          <p className="small-text">WHAT CULTURE IS NOT</p>
          <h2>
            Culture Is Not Perks. <br />
            Standards Create Culture.
          </h2>
        </div>

        {/* 2 Cards Grid (No Hover Glow) */}
        <div className="cult-std-grid">
          {/* Left Dark Card */}
          <div className="cult-std-card">
            <span className="cult-std-tag">THE MISCONCEPTION</span>
            <ul className="points cult-std-list">
              <li>Coffee is not culture.</li>
              <li>A dinner is not culture.</li>
              <li>A celebration is not culture.</li>
              <li>A motivational poster is not culture.</li>
            </ul>
            <p className="cult-std-note">
              THOSE THINGS CREATE MOMENTS. THEY DO NOT CREATE STANDARDS.
            </p>
          </div>

          {/* Right Blue Card */}
          <div className="cult-std-card cult-std-blue">
            <span className="cult-std-tag blue-tag">REAL CULTURE</span>
            <ul className="points cult-std-list">
              <li>How leaders lead.</li>
              <li>How teams collaborate.</li>
              <li>How performance is recognized.</li>
              <li>How mistakes are handled.</li>
              <li>How clients are treated.</li>
              <li>How learning is encouraged.</li>
              <li>How accountability is enforced.</li>
            </ul>
            <p className="cult-std-note">
              CULTURE IS HOW PEOPLE BEHAVE WHEN THINGS ARE DIFFICULT.
            </p>
          </div>
        </div>

        {/* Bottom Closer Text */}
        <p className="closer">Perks create moments. Standards create culture.</p>
      </div>
    </section>
  );
};

export default CultureStandards;
