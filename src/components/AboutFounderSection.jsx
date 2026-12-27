import React from 'react';

const AboutFounderSection = () => {
  return (
    <section className="plate alt">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <p className="small-text">A VISION FOR THE INFRASTRUCTURE AGE</p>
        <h2 style={{ margin: '12px 0 22px 0' }}>The Founder's Declaration</h2>

        <blockquote style={{ fontSize: 'clamp(24px, 2.8vw, 38px)', fontWeight: 600, lineHeight: 1.24, color: 'var(--white)', margin: '0 0 22px 0', maxWidth: '34ch' }}>
          We are not building Mentor Global to win a place in today's market. We
          are building the foundation for the markets that must come next.
        </blockquote>

        <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--silver)', maxWidth: '68ch', margin: '0 0 28px 0' }}>
          A world where healthcare becomes accessible, finance moves with trust,
          insurance becomes intelligent, companies operate through connected
          systems, and innovation is no longer limited by geography, complexity,
          or legacy infrastructure.
        </p>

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
  );
};

export default AboutFounderSection;
