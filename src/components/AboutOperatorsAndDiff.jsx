import React from 'react';

const operatorPoints = [
  'Hospitals operated',
  'Health companies built',
  'Claims managed',
  'Provider networks scaled',
  'Products designed',
  'Finance structured',
  'Technology deployed',
  'Regulated businesses governed',
];

const diffCards = [
  { icon: 'fa-solid fa-code-branch', title: 'Infrastructure First', desc: 'We build rails, not isolated products.' },
  { icon: 'fa-solid fa-layer-group', title: 'Five Connected Layers', desc: 'We connect healthcare, insurance, fintech, AI, and operating systems.' },
  { icon: 'fa-solid fa-circle-check', title: 'Validated in Complex Markets', desc: 'Our infrastructure has been shaped in real operational environments where healthcare, finance, claims, providers, and users meet complexity daily.' },
  { icon: 'fa-solid fa-globe', title: 'Operational Global Chapters', desc: 'Our UAE and US chapters are operational, giving Mentor Global active international execution capability.' },
  { icon: 'fa-solid fa-microchip', title: 'Powered by Mentor Innovation and DeXa', desc: 'Technology and intelligence sit at the center of our group.' },
  { icon: 'fa-solid fa-city', title: 'Built for Others to Build', desc: 'We empower companies, clients, subsidiaries, and partners to build on top of our infrastructure.' },
];

const AboutOperatorsAndDiff = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <section className="plate">
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div className="two-column-layout" style={{ alignItems: 'start' }}>
            <div>
              <p className="small-text">BUILT BY OPERATORS</p>
              <h2 style={{ margin: '12px 0 20px 0' }}>
                Built by <br /> Operators, <br /> Architects, <br /> and Builders
              </h2>
              <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 18px 0', maxWidth: '50ch' }}>
                Mentor Global is built by people who have operated hospitals,
                built health companies, managed claims, scaled provider
                networks, designed products, structured finance, deployed
                technology, and governed regulated businesses.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 28px 0', maxWidth: '50ch' }}>
                This matters because infrastructure cannot be imagined from a
                slide deck. It must be built from operational truth.
              </p>
              <a href="/leadership" className="btn">Meet the Leadership Architects</a>
            </div>

            <div className="boxes stop">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: 'var(--green)',
                  marginBottom: '16px',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }}></span>
                SYSTEM CORE · Live
              </span>

              <ul className="points">
                {operatorPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="plate alt">
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <p className="small-text">DIFFERENTIATORS</p>
          <h2 style={{ margin: '12px 0 38px 0' }}>What Makes Mentor Global Different</h2>

          <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
            {diffCards.map((item, idx) => (
              <div key={idx} className="boxes stop" onMouseMove={handleMouseMove}>
                <div style={{ fontSize: '30px', color: '#ffffff', marginBottom: '20px' }}>
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutOperatorsAndDiff;
