import React from 'react';

const timeline = [
  { step: '1. Pakistan validation', status: 'ACTIVE', expanding: false },
  { step: '2. Singapore holding structure', status: 'ACTIVE', expanding: false },
  { step: '3. UAE operational chapter', status: 'ACTIVE', expanding: false },
  { step: '4. US operational chapter', status: 'ACTIVE', expanding: false },
  { step: '5. Global technology client ecosystem', status: 'EXPANDING', expanding: true },
];

const AboutOperationalChapters = () => {
  return (
    <section className="plate alt">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div className="two-column-layout" style={{ alignItems: 'start' }}>
          <div>
            <p className="small-text">OPERATIONAL CHAPTERS</p>
            <h2 style={{ margin: '12px 0 20px 0' }}>
              UAE and US <br /> Chapters Are <br /> Operational
            </h2>
            <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 18px 0', maxWidth: '52ch' }}>
              Mentor Global has moved beyond planning and entered active
              international execution. The UAE and US chapters are operational,
              giving the group a stronger foundation for regional expansion,
              enterprise partnerships, and global health fintech infrastructure
              growth.
            </p>
            <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: 0, maxWidth: '52ch' }}>
              The UAE chapter positions Mentor Global closer to GCC healthcare,
              insurance, and fintech opportunities. The US chapter gives the
              group access to one of the world's most advanced and complex
              healthcare, insurance, employer benefits, and technology markets.
            </p>
          </div>

          <div className="boxes stop">
            <span className="small-text" style={{ color: 'var(--silver-lo)', display: 'block', marginBottom: '12px' }}>
              EXPANSION TIMELINE
            </span>

            {timeline.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px 0',
                  borderBottom: idx < timeline.length - 1 ? '1px solid var(--line)' : 'none',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: 'var(--white)',
                }}
              >
                <span>{item.step}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    color: item.expanding ? '#6f9bff' : 'var(--green)',
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }}></span>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOperationalChapters;
