import React from 'react';

const cultureSteps = [
  {
    num: '1',
    title: 'Belief',
    desc: 'Why we exist and what we stand for.',
  },
  {
    num: '2',
    title: 'Behavior',
    desc: 'How we show up when work becomes difficult.',
  },
  {
    num: '3',
    title: 'Execution',
    desc: 'How we build, ship, and serve every day.',
  },
  {
    num: '4',
    title: 'Outcome',
    desc: 'The results clients and employees experience.',
  },
  {
    num: '5',
    title: 'Trust',
    desc: 'The long-term asset every action either earns or erodes.',
  },
];

const CultureSystemSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate">
      <div className="cult-sys-wrapper">
        {/* Top 2-Column Intro Section */}
        <div className="two-column-layout cult-sys-top">
          {/* Left Column */}
          <div>
            <p className="small-text">CULTURE OPERATING SYSTEM</p>
            <h2>
              Culture Is the <br />
              Operating <br />
              System Behind <br />
              Execution
            </h2>
          </div>

          {/* Right Column */}
          <div className="cult-sys-right">
            <p className="cult-sys-para">
              Every company has a culture. Some design it intentionally. Others
              inherit it by accident.
            </p>
            <p className="cult-sys-para">
              At Mentor Global, culture must be deliberate. It must be visible
              in behavior, clear in expectations, and experienced by both
              clients and team members.
            </p>

            <h3 className="cult-sys-quote">
              Culture is not what we write on a wall. Culture is what we
              repeatedly do when the work becomes difficult.
            </h3>

            <p className="cult-sys-para">
              It shows up in how leaders lead, how teams solve problems, how
              clients are served, how feedback is given, how mistakes are
              handled, how AI is used, how decisions are made, and how
              accountability is enforced.
            </p>
          </div>
        </div>

        {/* Bottom 5 Numbered Cards Grid (Reusing .steps & .boxes.stop) */}
        <div className="steps cult-sys-steps">
          {cultureSteps.map((item) => (
            <div
              key={item.num}
              className="boxes stop"
              onMouseMove={handleMouseMove}
            >
              <b>{item.num}</b>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CultureSystemSection;
