import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules } from '@fortawesome/free-solid-svg-icons';

const dailyWorkCards = [
  {
    icon: 'fa-solid fa-circle-plus', // Yahan apna icon class name likhein
    title: 'Client Value',
    desc: "We start with the client's real problem and work toward measurable outcomes.",
  },
  {
    icon: 'fa-solid fa-user-check',
    title: 'Ownership',
    desc: 'We own outcomes, not only tasks. We communicate early, solve actively, and take responsibility.',
  },
  {
    icon: 'fa-solid fa-clock',
    title: 'Accountability',
    desc: 'Targets matter. Deadlines matter. Follow through matters.',
  },
  {
    icon: 'fa-solid fa-arrow-trend-up',
    title: 'Growth Mindset',
    desc: 'Every employee should become stronger through exposure, feedback, responsibility, and learning.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'AI First Execution',
    desc: 'Every team should learn how to use AI to improve speed, quality, insight, and scale.',
  },
  {
    icon: 'fa-solid fa-comments',
    title: 'Honest Feedback',
    desc: 'Growth requires truth. Feedback must be clear, respectful, and timely.',
  },
  {
    icon: 'fa-solid fa-chart-column',
    title: 'Data Discipline',
    desc: 'We use evidence, dashboards, performance signals, and metrics to improve decisions.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Ethics and Trust',
    desc: 'In healthcare, insurance, fintech, and AI, trust is not optional. It is the foundation.',
  },
  {
    icon: 'fa-solid fa-users',
    title: 'Team Energy',
    desc: 'We challenge ideas, celebrate progress, support one another, and build with purpose.',
  },
];

const CultureDailyWork = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="plate">
      <div className="cult-dw-wrapper">
        <div className="cult-dw-header">
          <p className="small-text">CULTURE IN ACTION</p>
          <h2>
            How Our Culture <br />
            Shows Up in Daily Work
          </h2>
        </div>

        <div className="cult-dw-grid">
          {dailyWorkCards.map((item, index) => (
            <div
              key={index}
              className="cult-dw-card"
              onMouseMove={handleMouseMove}
            >
              <div className="cult-dw-icon">
                <i className={item.icon}></i>
              </div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CultureDailyWork;
