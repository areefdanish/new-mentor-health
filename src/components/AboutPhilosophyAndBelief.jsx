import React from 'react';

const AboutPhilosophyAndBelief = () => {
  return (
    <>
      <section className="plate alt">
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div className="two-column-layout" style={{ alignItems: 'start' }}>
            <div>
              <p className="small-text">OUR PHILOSOPHY</p>
              <h2 style={{ margin: '12px 0 20px 0' }}>
                Value for <br /> Our Clients. <br /> Growth for <br /> Our Employees.
              </h2>
              <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 18px 0' }}>
                Mentor Global is built on a dual philosophy.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: '0 0 18px 0', maxWidth: '48ch' }}>
                We create value for our clients by helping them launch faster,
                operate smarter, reduce friction, improve visibility, and build
                on infrastructure instead of starting from zero.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', margin: 0, maxWidth: '48ch' }}>
                We create growth for our employees by giving them ownership,
                learning, systems, performance clarity, leadership exposure, and
                the opportunity to grow with the company as the infrastructure scales.
              </p>
            </div>

            <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
              <div className="boxes stop">
                <h3 style={{ marginBottom: '16px' }}>Value for Clients</h3>
                <ul className="points">
                  <li>Faster launch</li>
                  <li>Better operating visibility</li>
                  <li>Lower complexity</li>
                  <li>Scalable infrastructure</li>
                  <li>Governed intelligence</li>
                  <li>Market ready systems</li>
                </ul>
              </div>

              <div
                className="boxes stop"
                style={{
                  background: 'linear-gradient(155deg, #0b1c42 0%, #09122b 65%, #070b1a 100%)',
                  borderColor: 'rgba(59, 130, 246, 0.35)',
                }}
              >
                <h3 style={{ marginBottom: '16px' }}>Growth for Employees</h3>
                <ul className="points">
                  <li>Learning culture</li>
                  <li>Ownership</li>
                  <li>Growth OS</li>
                  <li>Performance clarity</li>
                  <li>Leadership development</li>
                  <li>Shared success</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="plate">
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <div className="two-column-layout" style={{ alignItems: 'start' }}>
            <div>
              <p className="small-text">OUR BELIEF</p>
              <h2 style={{ marginTop: '12px' }}>
                The Systems <br /> We Connect
              </h2>
            </div>

            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', margin: 0 }}>Healthcare is essential.</h3>
                <h3 style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', margin: 0 }}>Insurance protects risk.</h3>
                <h3 style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', margin: 0 }}>Fintech moves value.</h3>
                <h3 style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', margin: 0 }}>AI creates intelligence.</h3>
                <h3 style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', margin: 0 }}>Operating systems create discipline.</h3>
              </div>
              <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--silver)', marginTop: '24px', maxWidth: '50ch' }}>
                Mentor Global builds the infrastructure that connects them into
                one trusted global architecture.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPhilosophyAndBelief;
