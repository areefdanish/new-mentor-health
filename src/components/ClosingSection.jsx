import React from 'react';

const featurePillsList = [
  'DESIGN STRUCTURES',
  'INSURANCE TRANSPARENCY',
  'LIQUIDITY CONTROL',
  'AUDIT VISIBILITY',
  'HEALTH CREDIT',
  'UNIFIED DATA ENGINE',
];

const ClosingSection = () => {
  return (
    <>
      {/* 1. TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div className="closing-container">
          <p className="closing-small-label">TESTIMONIALS</p>
          <h2 className="testimonials-heading">What clients say about Mentor Health</h2>
          <p className="testimonials-subtext">
            Real client feedback from leadership teams using Mentor Health infrastructure.
          </p>

          <div className="client-voice-box">
            <span className="closing-small-label">CLIENT VOICE</span>
            <div className="gold-stars-row" aria-label="5 out of 5 stars">
              ★★★★★
            </div>

            <blockquote className="testimonial-quote-text">
              “Mentor Health helped us control healthcare costs while improving employee trust.”
            </blockquote>

            <div className="testimonial-author-info">
              <strong>Adeel Khan</strong>
              <span>Head of HR · Nexa Logistics</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FINAL CALL TO ACTION SECTION (THE STANDARD) */}
      <section className="final-cta-section">
        <div className="cta-blue-glow"></div>

        <div className="closing-container">
          <p className="closing-small-label">THE STANDARD</p>
          <h2 className="final-cta-heading">
            Build Your Corporate<br />
            Health Infrastructure
          </h2>

          <p className="final-cta-lead">Healthcare should be governed, not managed reactively.</p>
          <p className="final-cta-subtext">It should be measurable. It should be predictable.</p>

          <p className="final-cta-bold-line">
            Design structures. Control liquidity. Ensure transparency. Track every rupee.
          </p>

          <div className="cta-feature-pills">
            {featurePillsList.map((pillText) => (
              <span className="cta-single-pill" key={pillText}>
                {pillText}
              </span>
            ))}
          </div>

          <div className="cta-buttons-group">
            <a className="primary-blue-button" href="/register-company">
              Start Your Infrastructure
            </a>
            <a className="secondary-dark-button" href="/request-demo">
              Request Demo
            </a>
          </div>

          <p className="cta-caps-tagline">NO BROKERS. NO FRAGMENTATION. NO GUESSWORK.</p>

          <p className="cta-bottom-paragraph">
            Mentor enables organizations to design benefit structures aligned to their workforce, select insurance transparently, manage liquidity, and track every rupee through one unified system.
          </p>

          <p className="cta-email-link">
            CORPORATEBUSINESS@THEMENTORHEALTH.COM
          </p>
        </div>
      </section>
    </>
  );
};

export default ClosingSection;
