import React, { useState, useEffect, useRef } from 'react';

const citiesList = [
  'KARACHI',
  'LAHORE',
  'ISLAMABAD',
  'FAISALABAD',
  'MULTAN',
  'QUETTA',
  'PESHAWAR',
];

const statsData = [
  { id: 1, target: 300, suffix: '+', label: 'HOSPITALS ACROSS 63 CITIES' },
  { id: 2, target: 15000, suffix: '+', label: 'VERIFIED DOCTORS' },
  { id: 3, target: 100, suffix: '+', label: 'PHARMACY LOCATIONS' },
  { id: 4, target: 1200, suffix: '+', label: 'LABORATORY ACCESS POINTS' },
];

const NetworkSection = () => {
  const [selectedCity, setSelectedCity] = useState('NATIONWIDE');
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const statsEl = statsRef.current;
    if (!statsEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let step = 0;
          const totalSteps = 50;

          const timer = setInterval(() => {
            step += 1;
            const progress = step / totalSteps;
            const updated = statsData.map((item) => Math.round(item.target * progress));
            setCounts(updated);

            if (step >= totalSteps) {
              setCounts(statsData.map((item) => item.target));
              clearInterval(timer);
            }
          }, 30);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(statsEl);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className="net-section">
      <div className="net-container">
        {/* Top 2-Column Layout */}
        <div className="net-top-grid">
          {/* Left Side */}
          <div className="net-left">
            <p className="small-text">NATIONWIDE ACCESS</p>
            <h2>Infrastructure Means Nothing If Access Fails in Reality</h2>
            <p className="net-lead">Your system is only as strong as the network behind it.</p>
            <p className="net-body">
              Mentor connects your workforce to a verified nationwide healthcare network. Urban and semi urban coverage. Real time eligibility checks. Instant authorization. Cashless where applicable. Wallet enabled where required. No delays at the counter. No uncertainty. No breakdown in experience.
            </p>

            <p className="net-caps-white">ACCESS IS NOT PROMISED. IT IS DELIVERED IN REAL TIME.</p>
            <p className="net-caps-white">NO PAPERWORK. NO CALLS. NO FRICTION AT THE POINT OF CARE.</p>

            {/* 7 Cities Pills */}
            <div className="net-cities">
              {citiesList.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`city-pill ${selectedCity === city ? 'active' : ''}`}
                  onMouseEnter={() => setSelectedCity(city)}
                  onMouseLeave={() => setSelectedCity('NATIONWIDE')}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Clean Adjusted Live Network Card */}
          <div className="net-right">
            <div className="net-status-card">
              <div className="status-top">
                <span className="status-dot"></span>
                <span>SYSTEM STATUS</span>
              </div>

              <strong>
                Interactive Map Active
              </strong>

              <p>LIVE & ACTIVE</p>

              

              
            </div>
          </div>
        </div>

        {/* Bottom 4 Stats Row */}
        <div className="net-stats-grid" ref={statsRef}>
          {statsData.map((stat, idx) => (
            <div className="net-stat-box" key={stat.id}>
              <strong>
                {counts[idx].toLocaleString('en-US')}
                {stat.suffix}
              </strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom Tagline */}
        <p className="net-closer">
          Employees don’t experience the system.<br />
          They experience the network behind it.
        </p>
      </div>
    </section>
  );
};

export default NetworkSection;
