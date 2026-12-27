import React from 'react';

const Aiinfrastructure = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const layers = [
    {
      title: "USER INTERACTION LAYER",
      iconClass: "fa-solid fa-user-gear", // Yahan apna Font Awesome icon class daal sakte hain
    },
    {
      title: "INTELLIGENCE RAIL (DEXA)",
      iconClass: "fa-solid fa-microchip",
    },
    {
      title: "POLICY & COMPLIANCE CORE",
      iconClass: "fa-solid fa-shield-halved",
    },
    {
      title: "DATA & NETWORK BASE",
      iconClass: "fa-solid fa-database",
    },
  ];

  return (
    <div>
      <section className="plate">
        <div className="two-column-layout">
          {/* Left Side Content */}
          <div className="left-heading-column">
            <h2>
              Built Like <br />
              Infrastructure. <br />
              Not Like a <br />
              Chat Widget.
            </h2>

            <p className="ai-infra-lead">
              DEXA is not an isolated assistant sitting on top of the product.
            </p>

            <p className="ai-infra-body">
              It is designed as the intelligence layer inside Mentor's
              healthcare infrastructure.
            </p>

            <p className="ai-infra-body">
              It helps users ask better questions, understand approved rules,
              select the right healthcare rail, navigate care, submit claims,
              check status, understand cost, use wallet balance, evaluate health
              credit, and move through governed workflows.
            </p>

            <p className="closer">
              The goal is not chat. <br />
              The goal is better <br />
              healthcare decisions at <br />
              system level.
            </p>
          </div>

          {/* Right Side 4 Stacked Cards + Bottom Statements */}
          <div className="ai-infra-right">
            <div className="ai-infra-stack">
              {layers.map((item, index) => (
                <div
                  key={index}
                  className="ai-infra-card"
                  onMouseMove={handleMouseMove}
                >
                  <div className="ai-infra-icon">
                    <i className={item.iconClass}></i>
                  </div>
                  <h3>{item.title}</h3>
                </div>
              ))}
            </div>

            <div className="ai-infra-statements">
              <p>DEXA EXPLAINS.</p>
              <p>DEXA RECOMMENDS.</p>
              <p>DEXA ESCALATES.</p>
              <p>DEXA HELPS THE SYSTEM ACT SMARTER.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aiinfrastructure;
