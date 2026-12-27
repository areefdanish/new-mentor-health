import React from 'react';

const chapters = [
  {
    icon: 'fa-solid fa-building-columns',
    title: 'Singapore',
    desc: 'Strategic holding structure and global governance layer.',
    foot: 'STRATEGIC HOLDING STRUCTURE',
  },
  {
    icon: 'fa-solid fa-circle-check',
    title: 'Pakistan',
    desc: "Core operating and validation market where Mentor's healthcare, TPA, provider, claims, benefits, fintech, and technology infrastructure has been tested in real world complexity.",
    foot: 'CORE OPERATING AND VALIDATION MARKET',
  },
  {
    icon: 'fa-solid fa-globe',
    title: 'United Arab Emirates',
    desc: 'Operational chapter and regional expansion hub for GCC healthcare, insurance, fintech, white labeled platforms, and enterprise partnerships.',
    foot: 'OPERATIONAL CHAPTER',
  },
  {
    icon: 'fa-solid fa-flag-usa',
    title: 'United States',
    desc: 'Operational chapter and enterprise scale market for employer health infrastructure, insurance technology, fintech integrations, and global platform partnerships.',
    foot: 'OPERATIONAL CHAPTER',
  },
  {
    icon: 'fa-solid fa-network-wired',
    title: 'Global Technology Client Ecosystem',
    desc: 'Technology clients and partners across Asia, the Middle East, Africa, North America, and other growth markets.',
    foot: 'MULTI REGION',
  },
];

const AboutGlobalPresence = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="plate">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <p className="small-text">GLOBAL PRESENCE</p>
        <h2 style={{ margin: '12px 0 18px 0' }}>
          Global Presence With <br /> Operational Chapters
        </h2>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 36px 0', maxWidth: '64ch' }}>
          Mentor Global is structured for global expansion. The group combines
          Singapore based holding strategy, Pakistan based market validation,
          operational UAE and US chapters, and a growing global technology client
          ecosystem.
        </p>

        <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
          {chapters.map((item, idx) => (
            <div
              key={idx}
              className="boxes stop"
              onMouseMove={handleMouseMove}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '24px' }}
            >
              <div>
                <div style={{ fontSize: '30px', color: '#ffffff', marginBottom: '20px' }}>
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <span className="small-text" style={{ color: 'var(--silver-lo)', margin: 0 }}>
                {item.foot}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutGlobalPresence;
