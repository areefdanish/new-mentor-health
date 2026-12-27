import React from 'react';

const orgCards = [
  {
    icon: 'fa-solid fa-globe',
    title: 'Mentor Global',
    desc: 'Vision, capital allocation, governance, market entry, brand architecture, global partnerships, group strategy.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'Mentor Innovation and DeXa',
    desc: 'Technology engine and intelligence engine powering every infrastructure layer.',
  },
  {
    icon: 'fa-solid fa-building',
    title: 'Subsidiaries, Chapters, Clients, Partners',
    desc: 'Local execution, partnerships, regulation adaptation, client service, and regional scale.',
  },
];

const AboutWhoWeAre = () => {
  return (
    <section className="plate">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div className="two-column-layout" style={{ alignItems: 'start' }}>
          <div>
            <p className="small-text">MENTOR GLOBAL</p>
            <h2 style={{ margin: '12px 0 20px 0' }}>Who We Are</h2>
            <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 18px 0', maxWidth: '50ch' }}>
              Mentor Global is a global health fintech infrastructure holding
              company. We build the systems that allow healthcare, insurance,
              fintech, AI, and company operating infrastructure to work as one
              connected ecosystem.
            </p>
            <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 18px 0', maxWidth: '52ch' }}>
              Our role is not to build isolated products. Our role is to build
              the rails that help companies launch, operate, automate, insure,
              finance, govern, and scale across markets.
            </p>
            <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: 0, maxWidth: '52ch' }}>
              Mentor Global operates through a holding company model, with
              Singapore as the strategic structure, Pakistan as a core operating
              and validation market, and operational chapters in the UAE and the
              United States.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {orgCards.map((item, idx) => (
              <div
                key={idx}
                className="boxes stop"
                style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}
              >
                <div style={{ fontSize: '28px', color: '#ffffff', marginTop: '2px', flexShrink: 0 }}>
                  <i className={item.icon}></i>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutWhoWeAre;
