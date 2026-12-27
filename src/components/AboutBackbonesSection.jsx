import React from 'react';

const techTags = ['Healthcare', 'Insurance', 'Fintech', 'AI', 'Company Operating'];

const AboutBackbonesSection = () => {
  return (
    <section className="plate">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div className="two-column-layout" style={{ alignItems: 'start' }}>
          <div>
            <p className="small-text">BACKBONE</p>
            <h2 style={{ margin: '12px 0 20px 0' }}>
              Technology <br /> Built by Mentor <br /> Innovation. <br />
              Intelligence <br /> Powered <br /> by DeXa.
            </h2>
            <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 18px 0' }}>
              Mentor Global's infrastructure is powered by two critical layers.
            </p>
            <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 18px 0', maxWidth: '52ch' }}>
              Mentor Innovation is the technology engine. It builds the platforms,
              APIs, portals, apps, workflows, SaaS, PaaS, and white labeled
              systems that allow the group and its partners to deploy
              infrastructure across markets.
            </p>
            <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: 0, maxWidth: '52ch' }}>
              DeXa is the intelligence processing engine. It makes the
              infrastructure more guided, responsive, explainable, and
              autonomous across approved knowledge, rules, workflows, agents,
              monitoring, and human approval.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="boxes stop" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontSize: '28px', color: '#ffffff' }}>
                <i className="fa-solid fa-gear"></i>
              </div>
              <div>
                <span className="small-text" style={{ color: 'var(--silver-lo)', display: 'block', marginBottom: '6px' }}>
                  TECHNOLOGY ENGINE
                </span>
                <h3 style={{ margin: 0 }}>Mentor Innovation</h3>
              </div>
            </div>

            <div className="boxes stop" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontSize: '28px', color: '#ffffff' }}>
                <i className="fa-solid fa-microchip"></i>
              </div>
              <div>
                <span className="small-text" style={{ color: 'var(--silver-lo)', display: 'block', marginBottom: '6px' }}>
                  INTELLIGENCE PROCESSING ENGINE
                </span>
                <h3 style={{ margin: 0 }}>DeXa</h3>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px', marginTop: '8px' }}>
              {techTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--white)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--line-hi)',
                    padding: '8px 15px',
                    borderRadius: '999px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBackbonesSection;
