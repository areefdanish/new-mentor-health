import React from "react";

const SolutionCorporateHealthBenefitSection = () => {
  return (
    <section className="plate">
      <div className="diagnostic-container">
        {/* Left Side Content */}
        <div className="left-column">
          <p className="small-text">
            CORPORATE HEALTH BENEFIT <br />
            INFRASTRUCTURE DIAGNOSTIC
          </p>

          <h2 className="left-heading">
            Design the <br />
            Healthcare <br />
            Benefit <br />
            Infrastructure <br />
            Your Company <br />
            Actually Needs
          </h2>
        </div>

        {/* Right Side Content */}
        <div className="right-column">
          <p className="right-lead-text">
            Answer a few guided questions about your workforce, budget, current
            healthcare model, and pain points. Mentor will recommend the best
            rail or combination of rails for your company.
          </p>

          <p className="right-sub-text">
            This is not a generic quiz. It is a structured recommendation engine
            for employers who want healthcare to be governed, measurable,
            predictable, and built around their real company structure.
          </p>

          <a href="/design-your-plan" className="btn register-btn">
            Start Diagnostic
          </a>

          <div className="badges-wrapper">
            <span className="badge-pill">SECP Licensed TPA</span>
            <span className="badge-pill">Shariah Compliant</span>
            <span className="badge-pill">300+ Hospitals</span>
            <span className="badge-pill">15,000+ Doctors</span>
            <span className="badge-pill">1,200+ Labs</span>
            <span className="badge-pill">Nationwide Access</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionCorporateHealthBenefitSection;
