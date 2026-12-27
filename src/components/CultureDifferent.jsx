import React from 'react';

const marketPills = [
  'Different markets',
  'Different regulations',
  'Different teams',
  'Different time zones',
];

const standardsList = [
  'Value for clients',
  'Growth for employees',
  'AI first execution',
  'Human responsibility',
  'Ethical conduct',
  'Ownership',
  'Accountability',
  'Trust',
];

const CultureDifferent = () => {
  return (
    <section className="plate">
      <div className="cult-diff-wrapper">
        <div className="two-column-layout cult-diff-grid">
          {/* Left Column */}
          <div>
            <p className="small-text">GLOBAL CULTURE</p>
            <h2>
              Different <br />
              Markets. One <br />
              Global Mind.
            </h2>

            <p className="cult-diff-lead">
              Mentor Global is building across multiple markets, regions, and
              future global geographies.
            </p>

            <div className="cult-diff-pills">
              {marketPills.map((pill, idx) => (
                <span key={idx} className="cult-diff-pill">
                  {pill}
                </span>
              ))}
            </div>

            <h3 className="cult-diff-quote">
              But one mission. <br />
              One purpose. <br />
              One global mind.
            </h3>
          </div>

          {/* Right Column */}
          <div>
            <p className="cult-diff-right-intro">
              Wherever Mentor Global operates, the standards remain the same.
            </p>

            <ul className="points cult-diff-list">
              {standardsList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="cult-diff-pillars-box">
              <span className="cult-diff-label">THREE CULTURE PILLARS</span>
              <h4 className="cult-diff-pillars-title">
                Value · Growth · AI First
              </h4>
              <span className="cult-diff-status">
                <span className="cult-diff-dot"></span> OPERATIONAL STATUS · SYNCHRONIZED
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureDifferent;
