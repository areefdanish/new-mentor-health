import React, { useState } from 'react';

const regionsData = [
  {
    id: 'sindh',
    name: 'Sindh',
    desc: 'Our regional hubs in Sindh are fully integrated with real-time claim adjudication systems.',
  },
  {
    id: 'punjab',
    name: 'Punjab',
    desc: 'Our regional hubs in Punjab are fully integrated with real-time claim adjudication systems.',
  },
  {
    id: 'kpk',
    name: 'Khyber Pakhtunkhwa (KPK)',
    desc: 'Our regional hubs in Khyber Pakhtunkhwa (KPK) are fully integrated with real-time claim adjudication systems.',
  },
  {
    id: 'balochistan',
    name: 'Balochistan',
    desc: 'Our regional hubs in Balochistan are fully integrated with real-time claim adjudication systems.',
  },
  {
    id: 'ict',
    name: 'Islamabad Capital Territory',
    desc: 'Our regional hubs in Islamabad Capital Territory are fully integrated with real-time claim adjudication systems.',
  },
  {
    id: 'gb',
    name: 'Gilgit Baltistan',
    desc: 'Our regional hubs in Gilgit Baltistan are fully integrated with real-time claim adjudication systems.',
  },
  {
    id: 'ajk',
    name: 'Azad Kashmir',
    desc: 'Our regional hubs in Azad Kashmir are fully integrated with real-time claim adjudication systems.',
  },
];

const NetworkRegionSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentRegion = regionsData[activeIndex];

  return (
    <section className="plate">
      <div className="ai-diff-wrapper">
        {/* Top Heading */}
        <div className="ai-diff-header">
          <h2>Regional Network Hubs</h2>
          <p className="small-text">
            SELECT A PROVINCE TO EXPLORE SPECIFIC CITY COVERAGE
          </p>
        </div>

        {/* 2-Column Layout (Reusing existing ai-diff classes) */}
        <div className="ai-diff-grid">
          {/* Left Side: 7 Region Tabs */}
          <div className="ai-diff-tabs">
            {regionsData.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`ai-diff-tab ${activeIndex === index ? 'active' : ''}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Right Side: Selected Region Panel */}
          <div className="net-reg-panel" key={currentRegion.id}>
            <h3 className="net-reg-title">{currentRegion.name}</h3>
            <span className="net-reg-label">REGIONAL SUPPORT</span>
            <p className="net-reg-desc">{currentRegion.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NetworkRegionSection;
