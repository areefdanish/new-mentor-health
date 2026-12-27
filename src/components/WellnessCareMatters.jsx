import React from 'react';

const WellnessCareMatters = () => {
  return (
    <div>
      <section className="plate">
        <div className="wellness-two-cols">
          {/* Left Column: WHY IT MATTERS */}
          <div className="wellness-col">
            <p className="small-text">WHY IT MATTERS</p>
            <h2>
              Prevention is <br />
              long-term cost <br />
              optimization
            </h2>
            <p className="wellness-lead">
              Link your wellness initiatives directly to your organization's
              financial and operational performance.
            </p>
            <p className="wellness-mid-label">
              With Mentor, wellness becomes measurable:
            </p>

            <ul className="points">
              <li>Preventive utilization reduces high-cost hospitalization risk</li>
              <li>Early diagnosis lowers long-term financial exposure</li>
              <li>Engaged employees show higher productivity</li>
              <li>Healthier workforce improves retention</li>
            </ul>

            <p className="closer">
              Wellness is no longer <br />
              an annual activity. <br />
              It becomes a measurable <br />
              business lever.
            </p>
          </div>

          {/* Right Column: EMPLOYER VALUE & VISIBILITY */}
          <div className="wellness-col">
            <p className="small-text">EMPLOYER VALUE &amp; VISIBILITY</p>
            <h2>
              Data-driven <br />
              workforce <br />
              health insights
            </h2>
            <p className="wellness-lead">
              Without accessing individual employee medical data, employers
              gain structured control and visibility.
            </p>
            <p className="wellness-mid-label">Employers gain:</p>

            <ul className="points">
              <li>Aggregated health risk insights</li>
              <li>Utilization trends across services</li>
              <li>Preventive vs reactive care ratios</li>
            </ul>

            <p className="closer">
              You don’t just offer wellness. <br />
              You understand your workforce <br />
              health.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WellnessCareMatters;
