import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  { id: 'insurance', label: 'Insurance', x: 112, y: 48 },
  { id: 'claims', label: 'Claims', x: 528, y: 48 },
  { id: 'reimbursements', label: 'Reimbursements', x: 88, y: 165 },
  { id: 'wellness', label: 'Wellness', x: 552, y: 165 },
  { id: 'opd', label: 'OPD & Pharmacy', x: 112, y: 282 },
  { id: 'governance', label: 'Governance', x: 528, y: 282 },
];

export default function ShiftSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  const sentence =
    'Managing healthcare through disconnected vendors creates cost without control. Annual negotiations do not solve it. More vendors do not fix it. More processes only add complexity.';

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = textRef.current?.querySelectorAll('.shift-word');
      if (words && words.length) {
        gsap.fromTo(
          words,
          { color: '#6f7182' },
          {
            color: '#ffffff',
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="shift-section" id="shift" ref={sectionRef}>
      <div className="shift-wrapper">
        <p className="small-text">THE SHIFT</p>
        <h2 className="shift-title">
          Healthcare Cannot Be Managed
          <br />
          As an Expense
        </h2>
        <p className="shift-main-para">It Has to Be Governed Like a System</p>

        <div className="shift-grid">
          {/* Left Side: Scroll Light-up Text */}
          <p className="shift-text" id="shiftText" ref={textRef}>
            {sentence.split(' ').map((word, index) => (
              <span key={index} className="shift-word">
                {word}{' '}
              </span>
            ))}
          </p>

          {/* Right Side: Connected Diagram + Bottom Copy */}
          <div className="shift-right">
            <figure className="shift-fig" id="shiftFig">
              <svg
                viewBox="0 0 640 330"
                role="img"
                aria-label="Disconnected healthcare services connecting into one governed system around Mentor"
              >
                <defs>
                  <radialGradient id="sfHalo">
                    <stop offset="0" stopColor="#0048ff" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#0048ff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Center Glow & Dashed Orbit */}
                <circle className="sf-halo" cx="320" cy="165" r="120" fill="url(#sfHalo)" opacity="0.22" />
                <circle
                  className="sf-orbit"
                  cx="320"
                  cy="165"
                  r="74"
                  fill="none"
                  stroke="#dcdde6"
                  strokeOpacity="0.22"
                  strokeDasharray="3 7"
                />

                {/* Blue Connecting Lines */}
                {nodes.map((node) => (
                  <line
                    key={node.id}
                    className="sf-line"
                    x1="320"
                    y1="165"
                    x2={node.x}
                    y2={node.y}
                  />
                ))}

                {/* Center Mentor Logo */}
                <g transform="translate(320,172) scale(2.5) translate(-260.488,-802.609)">
                  <path
                    d="M 271.871094 791.601562 C 270.59375 790.300781 269.160156 789.296875 267.585938 788.550781 C 267.585938 788.59375 267.589844 788.636719 267.589844 788.675781 C 267.589844 790.324219 267.03125 791.84375 266.085938 793.046875 C 265.242188 794.125 265.335938 795.660156 266.285156 796.640625 C 267.859375 798.269531 268.675781 800.277344 268.675781 802.609375 C 268.675781 804.941406 267.859375 806.945312 266.285156 808.625 C 264.714844 810.253906 262.820312 811.066406 260.488281 811.066406 C 258.15625 811.066406 256.203125 810.253906 254.632812 808.625 C 253.058594 806.945312 252.300781 804.941406 252.300781 802.609375 C 252.300781 800.277344 253.058594 798.269531 254.632812 796.640625 L 254.65625 796.613281 C 255.613281 795.636719 255.707031 794.101562 254.867188 793.023438 C 253.9375 791.824219 253.382812 790.316406 253.382812 788.675781 C 253.382812 788.636719 253.386719 788.59375 253.386719 788.550781 C 251.816406 789.296875 250.378906 790.300781 249.097656 791.601562 C 246.117188 794.585938 244.65625 798.269531 244.65625 802.609375 C 244.65625 806.996094 246.117188 810.683594 249.097656 813.667969 C 252.082031 816.652344 255.878906 818.167969 260.488281 818.167969 C 265.09375 818.167969 268.886719 816.652344 271.871094 813.667969 C 274.851562 810.683594 276.320312 806.996094 276.320312 802.609375 C 276.320312 798.269531 274.851562 794.585938 271.871094 791.601562"
                    fill="#ffffff"
                  />
                  <circle cx="260.488" cy="787.047" r="5.473" fill="#0048ff" />
                </g>

                {/* 6 Outer Boxes */}
                {nodes.map((node) => (
                  <g key={node.id} className="sf-node" transform={`translate(${node.x},${node.y})`}>
                    <rect x="-68" y="-17" width="136" height="34" rx="9" />
                    <text textAnchor="middle" y="4.5">
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </figure>

            <p className="shift-closer">Control comes from structure.</p>
            <p className="shift-closer">Structure comes from a system.</p>
            <p className="shift-highlight">That is what Mentor Health enables</p>
          </div>
        </div>
      </div>
    </section>
  );
}
