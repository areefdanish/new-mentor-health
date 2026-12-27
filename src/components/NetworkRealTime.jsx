import React from 'react';

const tiersData = [
  {
    id: 'tier-1',
    title: 'Tier 1 (Premier)',
    iconClass: 'fa-solid fa-hospital', // Yahan apni pasand ka Font Awesome icon class daal sakte hain
  },
  {
    id: 'tier-2',
    title: 'Tier 2 (Standard)',
    iconClass: 'fa-solid fa-circle-plus',
  },
  {
    id: 'tier-3',
    title: 'Tier 3 (Essential)',
    iconClass: 'fa-solid fa-flask',
  },
];

const NetworkRealTimeSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate alt">
      <div className="net-rt-wrapper">
        {/* Top Heading */}
        <div className="net-rt-header">
          <h2>Real-time Capacity Matrix</h2>
        </div>

        {/* Top 3 Tier Cards */}
        <div className="net-rt-grid">
          {tiersData.map((tier) => (
            <div
              key={tier.id}
              className="net-rt-card"
              onMouseMove={handleMouseMove}
            >
              <div className="net-rt-icon">
                <i className={tier.iconClass}></i>
              </div>
              <h3>{tier.title}</h3>
            </div>
          ))}
        </div>

        {/* Bottom Full-Width Karachi Hub Card */}
        <div className="net-rt-hub-card" onMouseMove={handleMouseMove}>
          <h3>Karachi Hub</h3>
          <p className="net-rt-hub-desc">
            Strategically mapped healthcare nodes serving the Karachi
            metropolitan area with integrated digital ID verification.
          </p>
          <span className="net-rt-status">
            <span className="net-rt-dot"></span> NETWORK STATUS : LIVE &amp; ACTIVE
          </span>
        </div>
      </div>
    </section>
  );
};

export default NetworkRealTimeSection;
