import React from 'react';

const clientFeelings = [
  'They feel it when we respond quickly.',
  'They feel it when we solve the real issue.',
  'They feel it when we communicate clearly.',
  'They feel it when we own problems instead of passing them around.',
  'They feel it when we use technology to make their work easier.',
  'They feel it when we deliver with integrity.',
];

const valueFlowSteps = [
  'Internal Culture',
  'Execution Quality',
  'Client Value',
  'Trust',
  'Long Term Partnership',
];

const CultureClient = () => {
  return (
    <section className="plate alt">
      <div className="cult-cli-wrapper">
        <div className="two-column-layout cult-cli-grid">
          {/* Left Column */}
          <div>
            <p className="small-text">CLIENT VALUE</p>
            <h2>
              The Culture Our <br />
              Clients Feel
            </h2>
            <p className="cult-cli-lead">
              Clients may not see our internal meetings, tools, dashboards, or
              discussions. But they feel our culture through our work.
            </p>

            <ul className="points cult-cli-list">
              {clientFeelings.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Right Column */}
          <div className="cult-cli-right">
            <h3 className="cult-cli-subhead">
              Our internal culture directly shapes client value.
            </h3>
            <p className="cult-cli-desc">
              Better culture creates better execution. Better execution creates
              better trust. Better trust creates long term partnerships.
            </p>

            <div className="cult-cli-flow-box">
              <span className="cult-cli-label">THE CLIENT VALUE FLOW</span>

              <div className="cult-cli-flow-row">
                {valueFlowSteps.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="cult-cli-pill">{step}</span>
                    {idx < valueFlowSteps.length - 1 && (
                      <span className="cult-cli-arrow">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureClient;
