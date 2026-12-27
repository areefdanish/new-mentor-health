import React from 'react';

const points = [
  'One system connects patients, providers, payers, and corporates',
  'Regulator validated through an SECP licensed TPA in Pakistan',
  'Built in Singapore with global compliance architecture',
  'Operational presence across Pakistan, UAE, USA, and Singapore',
];

const hubs = ['UNITED STATES', 'UAE (DUBAI)', 'SINGAPORE', 'PAKISTAN'];

export default function SolutionSection() {
  return (
    <section className="plate" id="about">
      <div className="wrap solution-wrapper">
        {/* Left Side */}
        <div className="stack">
          <p className="small-text">THE SOLUTION</p>
          <h2>Mentor Health Is the Infrastructure Layer for Corporate Health</h2>
          <p className="lead">
            Not another vendor. A system that connects, governs, and optimizes your entire
            healthcare ecosystem.
          </p>
          <p className="body">
            We build AI-driven healthcare infrastructure that gives you control over cost, access,
            and utilization across your organization.
          </p>
          <p className="body" style={{ color: 'var(--white)' }}>
            Healthcare should be governed like a system. We make that possible.
          </p>
        </div>

        {/* Right Side */}
        <div>
          <p className="cap" style={{ marginBottom: '16px' }}>
            DESIGNED FOR SCALE. BUILT FOR GOVERNANCE. PROVEN IN REAL-WORLD OPERATIONS.
          </p>
          <ul className="points">
            {points.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <ul className="countries">
            {hubs.map((hub) => (
              <li key={hub}>{hub}</li>
            ))}
          </ul>
          <div className="solution-last-text">
            <span className="horizontal-gray-text">GLOBAL HUBS</span>
            <span className="horizontal-gray-text">TECH CONNECTIVITY</span>
          </div>
        </div>
      </div>
    </section>
  );
}
