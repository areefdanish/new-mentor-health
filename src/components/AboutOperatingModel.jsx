import React from 'react';

const opLayers = [
  {
    num: '1',
    layer: 'LAYER 01',
    title: 'Holding Layer',
    desc: 'Mentor Global defines vision, capital allocation, governance, market entry, brand architecture, global partnerships, and group strategy.',
  },
  {
    num: '2',
    layer: 'LAYER 02',
    title: 'Technology Engine',
    desc: 'Mentor Innovation builds platforms, APIs, SaaS, PaaS, white labeled systems, portals, apps, operating systems, and global infrastructure products.',
  },
  {
    num: '3',
    layer: 'LAYER 03',
    title: 'Intelligence Layer',
    desc: 'DeXa powers intelligence across the group. It understands context, retrieves approved knowledge, applies rules, routes workflows, supports decisions, monitors execution, and escalates sensitive actions for human approval.',
  },
  {
    num: '4',
    layer: 'LAYER 04',
    title: 'Market Execution Layer',
    desc: 'Subsidiaries and market chapters execute locally, build partnerships, adapt to regulation, serve clients, and scale regional presence.',
  },
];

const AboutOperatingModel = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="plate alt">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <p className="small-text">OUR OPERATING MODEL</p>
        <h2 style={{ margin: '12px 0 14px 0' }}>How Mentor Global Operates</h2>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, color: 'var(--silver-hi)', margin: '0 0 36px 0' }}>
          Holding strategy. Technology engine. Intelligence layer. Local execution.
        </p>

        <div className="steps">
          {opLayers.map((item) => (
            <div key={item.num} className="boxes stop" onMouseMove={handleMouseMove}>
              <b>{item.num}</b>
              <span className="small-text">{item.layer}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutOperatingModel;
