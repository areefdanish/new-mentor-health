import React from "react";

const SolutionRailsSection = () => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const railsData = [
    {
      title: "Insurance Rail",
      desc: "For structured risk transfer with transparent insurer selection.",
      link: "/rail-insurance",
      iconClass: "fa-solid fa-shield-halved",
    },
    {
      title: "Wallet-Based Pool",
      desc: "For real-time utilization control and liquidity visibility.",
      link: "/rail-wallet-pool",
      iconClass: "fa-solid fa-wallet",
    },
    {
      title: "Reimbursement Rail",
      desc: "For digital claims, audit trails, and approval governance.",
      link: "/rail-reimbursement",
      iconClass: "fa-solid fa-file-invoice",
    },
    {
      title: "Zero Budget Access",
      desc: "For employee savings and access without employer funding.",
      link: "/rail-zero-budget",
      iconClass: "fa-solid fa-bullseye",
    },
    {
      title: "Health Credit",
      desc: "For treat-now-pay-later access with governed employer-backed exposure.",
      link: "/rail-health-credit",
      iconClass: "fa-solid fa-credit-card",
    },
    {
      title: "Wellness & Preventive",
      desc: "For early risk detection, engagement, and long-term cost optimization.",
      link: "/rail-wellness",
      iconClass: "fa-solid fa-heart",
    },
  ];

  return (
    <section className="plate">
      <div className="sol-rails-wrapper">
        <div className="sol-rails-top">
          <h2 className="sol-rails-heading">Six rails. One ecosystem.</h2>
          <p className="sol-rails-subtext">
            Each organization can build the structure it needs, but every rail
            runs on the same core principles:
          </p>

          <div className="sol-tags-row">
            <span className="sol-pill-tag">GOVERNANCE</span>
            <span className="sol-pill-tag">VISIBILITY</span>
            <span className="sol-pill-tag">FLEXIBILITY</span>
            <span className="sol-pill-tag">DIGITAL EXECUTION</span>
            <span className="sol-pill-tag">BETTER HUMAN EXPERIENCE</span>
          </div>
        </div>

        <div className="sol-cards-grid">
          {railsData.map((item, index) => (
            <div
              key={index}
              href={item.link}
              className="sol-single-card"
              onMouseMove={handleMouseMove}
            >
              <div className="sol-card-icon">
                <i className={item.iconClass}></i>
              </div>

              <h3 className="sol-card-title">{item.title}</h3>
              <p className="sol-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionRailsSection;
