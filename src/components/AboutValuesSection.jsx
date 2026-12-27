import React from 'react';

const valuesList = [
  { icon: 'fa-solid fa-bolt', title: 'Innovation', desc: 'We build where old systems are too slow, too fragmented, or too dependent on manual coordination.' },
  { icon: 'fa-solid fa-layer-group', title: 'Scale', desc: 'Every system is designed to move from one market to many markets, from one tenant to many tenants, and from one use case to many ecosystems.' },
  { icon: 'fa-solid fa-shield-halved', title: 'Integrity', desc: 'We build with governance, transparency, auditability, and trust at the center of every infrastructure layer.' },
  { icon: 'fa-solid fa-sliders', title: 'Efficiency', desc: 'We simply complex operating systems so organizations can focus on outcomes, not administrative burden.' },
  { icon: 'fa-solid fa-arrow-trend-up', title: 'Empowerment', desc: 'We give companies the rails to build, launch, operate, and scale on their own terms.' },
  { icon: 'fa-solid fa-circle-check', title: 'Execution', desc: 'We are operators, not theorists. We build systems that must work in regulated, real world environments.' },
  { icon: 'fa-solid fa-microchip', title: 'Intelligence', desc: 'DeXa powers every platform with context, reasoning, workflow guidance, monitoring, and governed action.' },
];

const AboutValuesSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="plate alt">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <p className="small-text">OUR VALUES</p>
        <h2 style={{ margin: '12px 0 38px 0' }}>What Drives Us</h2>

        <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
          {valuesList.map((item, idx) => (
            <div key={idx} className="boxes stop" onMouseMove={handleMouseMove}>
              <div style={{ fontSize: '30px', color: '#ffffff', marginBottom: '20px' }}>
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

export default AboutValuesSection;
