import React from 'react';

const AboutWhyInfrastructure = () => {
  return (
    <section className="plate">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <p className="small-text">WHY INFRASTRUCTURE MATTERS</p>
        <h2 style={{ margin: '12px 0 18px 0' }}>
          Products solve moments. <br /> Infrastructure changes systems.
        </h2>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 16px 0', maxWidth: '64ch' }}>
          Products can solve one problem. Infrastructure can power thousands of
          companies.
        </p>
        <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 16px 0', maxWidth: '64ch' }}>
          A product may help one organization improve one workflow. Infrastructure
          creates the rails that many organizations can build on, integrate with,
          and scale through. Mentor Global is built on that belief.
        </p>
        <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 36px 0', maxWidth: '64ch' }}>
          We are not trying to own every service. We are building the foundation
          that allows healthcare, insurance, fintech, AI, and operating systems
          to work together.
        </p>

        <div className="two-column-layout" style={{ alignItems: 'stretch' }}>
          <div className="boxes stop">
            <span className="small-text" style={{ color: 'var(--silver-lo)', display: 'block', marginBottom: '16px' }}>
              PRODUCT THINKING
            </span>
            <ul className="points">
              <li>Feature focused</li>
              <li>Single use case</li>
              <li>Short term adoption</li>
              <li>Limited interoperability</li>
              <li>Hard to scale across markets</li>
            </ul>
          </div>

          <div
            className="boxes stop"
            style={{
              background: 'linear-gradient(155deg, #0b1c42 0%, #09122b 65%, #070b1a 100%)',
              borderColor: 'rgba(59, 130, 246, 0.35)',
            }}
          >
            <span className="small-text" style={{ color: '#6f9bff', display: 'block', marginBottom: '16px' }}>
              INFRASTRUCTURE THINKING
            </span>
            <ul className="points">
              <li>Rail focused</li>
              <li>Multi market</li>
              <li>Multi tenant</li>
              <li>API first</li>
              <li>Ecosystem value</li>
              <li>Built for global deployment</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutWhyInfrastructure;
