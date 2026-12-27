import React from 'react';

const AboutFutureAndClosing = () => {
  return (
    <>
      <section className="plate">
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <p className="small-text">THE FUTURE</p>
          <h2 style={{ margin: '12px 0 20px 0' }}>
            The Future Will Be Built on <br /> Intelligent Infrastructure
          </h2>
          <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 18px 0', maxWidth: '64ch' }}>
            We believe the next generation of companies will not be built from
            scratch. They will be built on intelligent infrastructure.
          </p>
          <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 18px 0', maxWidth: '66ch' }}>
            Mentor Global exists to create that foundation, so healthcare
            companies, insurers, fintechs, providers, employers, governments,
            entrepreneurs, and enterprise partners can move faster, scale
            smarter, and build systems people can trust.
          </p>
          <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 32px 0', maxWidth: '66ch' }}>
            Our ambition is not only to grow Mentor Global. Our ambition is to
            help thousands of companies build on infrastructure that makes access
            easier, finance smarter, intelligence more governed, and execution
            more disciplined.
          </p>

          <blockquote style={{ fontSize: 'clamp(22px, 2.6vw, 35px)', fontWeight: 600, lineHeight: 1.25, color: 'var(--white)', margin: '0 0 22px 0', maxWidth: '36ch' }}>
            “The next generation of companies will not start from zero. They will
            build on trusted infrastructure, where care moves faster, capital
            moves smarter, intelligence is governed, and execution becomes
            global by design.”
          </blockquote>

          <div>
            <b style={{ display: 'block', fontSize: '15px', color: 'var(--white)', marginBottom: '4px' }}>
              — Dr. Ali Rajwani
            </b>
            <span style={{ fontSize: '13.5px', color: 'var(--silver-lo)' }}>
              Founder, Board Director and Group CEO, Mentor Global
            </span>
          </div>
        </div>
      </section>

      <section className="insurance-section alt">
        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
          <p className="small-text">BUILD WITH MENTOR GLOBAL</p>
          <h2 style={{ margin: '12px 0 18px 0' }}>
            Build on infrastructure designed <br /> for global health fintech systems.
          </h2>
          <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 auto 32px auto' }}>
            Partner with Mentor Global to build, deploy, and scale infrastructure
            across healthcare, insurance, fintech, AI, and company operating systems.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            <a href="/demo" className="btn register-btn">Explore Infrastructure</a>
            <a href="/register" className="btn">Partner With Mentor Global</a>
            <a href="/demo" className="btn">Request Strategic Briefing</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutFutureAndClosing;
