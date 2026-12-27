import React from 'react';

const commitmentPoints = [
  'If we want ownership, leaders must show ownership.',
  'If we want transparency, leaders must communicate openly.',
  'If we want innovation, leaders must create room for experimentation.',
  'If we want AI first execution, leaders must use AI responsibly themselves.',
  'If we want trust, leaders must act in ways that earn it.',
];

const standardCards = [
  {
    icon: 'fa-solid fa-compass',
    title: 'Model the Standard',
    desc: 'Leaders must show the behavior they expect — ownership, accountability, AI first execution, and trust begin at the top.',
    footer: 'STANDARD 01',
  },
  {
    icon: 'fa-solid fa-sliders',
    title: 'Set Clear Expectations',
    desc: 'Targets, deadlines, scope, and quality are defined openly so teams can execute with confidence.',
    footer: 'STANDARD 02',
  },
  {
    icon: 'fa-solid fa-message',
    title: 'Give Honest Feedback',
    desc: 'Truth, delivered with respect and in time, is the foundation of growth, performance, and trust.',
    footer: 'STANDARD 03',
  },
  {
    icon: 'fa-solid fa-briefcase',
    title: 'Protect Trust',
    desc: 'Trust with clients, partners, employees, and regulators is the long term asset every leader is responsible for protecting.',
    footer: 'STANDARD 04',
  },
];

const LeadershipCommitment = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate alt">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div style={{ maxWidth: '920px' }}>
          <p className="small-text">LEADERSHIP COMMITMENT</p>
          <h2 style={{ margin: '14px 0 18px 0' }}>
            Built From the Top. <br />
            Lived by Everyone.
          </h2>
          <p style={{ fontSize: '16.5px', lineHeight: 1.55, color: 'var(--silver-hi)', margin: '0 0 26px 0' }}>
            Culture cannot be delegated to HR. Leadership must model it first.
          </p>

          <ul className="points">
            {commitmentPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          <h3 style={{ fontSize: 'clamp(22px, 2.3vw, 31px)', fontWeight: 600, lineHeight: 1.28, color: 'var(--white)', margin: '38px 0 36px 0' }}>
            At Mentor Global, culture becomes real when leadership <br />
            standards and team behavior move in the same direction.
          </h3>
        </div>

        {/* Existing .steps aur .boxes.stop classes (100% chalengi) */}
        <div className="steps">
          {standardCards.map((item, index) => (
            <div
              key={index}
              className="boxes stop"
              onMouseMove={handleMouseMove}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '24px' }}
            >
              <div>
                <div style={{ fontSize: '30px', color: '#ffffff', marginBottom: '20px' }}>
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

              <span className="small-text" style={{ color: 'var(--silver-lo)', margin: 0 }}>
                {item.footer}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipCommitment;
