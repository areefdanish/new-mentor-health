import React from 'react';

const hubs = [
  { icon: 'fa-solid fa-globe', title: 'Singapore', tag: 'HOLDING STRUCTURE' },
  { icon: 'fa-solid fa-globe', title: 'Pakistan', tag: 'CORE OPERATING AND VALIDATION MARKET' },
  { icon: 'fa-solid fa-globe', title: 'UAE', tag: 'OPERATIONAL CHAPTER' },
  { icon: 'fa-solid fa-globe', title: 'United States', tag: 'OPERATIONAL CHAPTER' },
];

const AboutHubsSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="plate">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <p className="small-text">OPERATIONAL HUBS</p>
        <h2 style={{ margin: '12px 0 36px 0' }}>
          POWERED BY MENTOR <br /> INNOVATION &amp; DEXA
        </h2>

        <div className="steps">
          {hubs.map((item, idx) => (
            <div
              key={idx}
              className="boxes stop"
              onMouseMove={handleMouseMove}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '28px' }}
            >
              <div>
                <div style={{ fontSize: '30px', color: '#ffffff', marginBottom: '20px' }}>
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
              </div>
              <span className="small-text" style={{ color: 'var(--silver-lo)', margin: 0 }}>
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutHubsSection;
