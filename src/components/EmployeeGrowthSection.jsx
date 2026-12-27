import React from 'react';

const growthPoints = [
  'Meaningful responsibility',
  'Clear expectations',
  'Regular feedback',
  'Performance based progression',
  'Exposure to healthcare, insurance, fintech, AI, and operating infrastructure',
  'AI enabled productivity',
  'Cross functional work',
  'Leadership opportunities',
  'A culture that rewards thinking, not only doing',
];

const pathwaySteps = [
  {
    num: '1',
    title: 'Join',
    desc: 'Enter Mentor Global with a clear understanding of mission, role, and standards.',
  },
  {
    num: '2',
    title: 'Learn',
    desc: 'Build depth across healthcare, insurance, fintech, AI, and operating infrastructure.',
  },
  {
    num: '3',
    title: 'Own',
    desc: 'Take responsibility for outcomes, not only tasks.',
  },
  {
    num: '4',
    title: 'Build',
    desc: 'Ship systems, products, workflows, and client impact.',
  },
  {
    num: '5',
    title: 'Lead',
    desc: 'Lead initiatives, teams, and decisions through execution and judgment.',
  },
  {
    num: '6',
    title: 'Mentor Others',
    desc: 'Multiply growth by mentoring the next builders inside Mentor Global.',
  },
];

const EmployeeGrowthSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate">
      <div className="emp-grow-wrapper">
        {/* Top 2-Column Section */}
        <div className="two-column-layout emp-grow-top">
          {/* Left Side */}
          <div>
            <p className="small-text">EMPLOYEE GROWTH</p>
            <h2>
              A Place to Learn, <br />
              Lead, and Build
            </h2>

            <p className="emp-grow-lead">
              Mentor Global should be a place where people do not remain the
              same.
            </p>

            <p className="emp-grow-body">
              We want people who think like builders, not task runners. People
              who want to understand the business, use technology intelligently,
              solve real problems, and contribute beyond job descriptions.
            </p>

            <p className="emp-grow-body">
              Growth at Mentor Global means learning through responsibility,
              feedback, exposure, execution, and innovation.
            </p>
          </div>

          {/* Right Side */}
          <div>
            <span className="emp-grow-label">GROWTH HAPPENS THROUGH</span>
            <ul className="points emp-grow-list">
              {growthPoints.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Growth Pathway Section */}
        <div className="emp-grow-pathway">
          <span className="emp-grow-label">GROWTH PATHWAY</span>

          <div className="steps emp-grow-steps">
            {pathwaySteps.map((step) => (
              <div
                key={step.num}
                className="boxes stop"
                onMouseMove={handleMouseMove}
              >
                <b>{step.num}</b>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployeeGrowthSection;
