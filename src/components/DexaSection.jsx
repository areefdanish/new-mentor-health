import React, { useState, useEffect } from 'react';

const chatConversations = [
  {
    question: 'We have rising reimbursements, employee confusion, and no clear cost visibility. What should we do?',
    answer:
      'Your situation may need a structured combination of:\n\n• Reimbursement Rail to digitize manual claims\n• Wallet-Based Pool Management to control predictable spend\n• Wellness and Preventive Care to reduce long-term risk\n\nI can ask a few questions and recommend the most suitable healthcare structure.',
    tags: ['REIMBURSEMENT RAIL', 'WALLET POOL', 'WELLNESS'],
  },
  {
    question: 'How can I reduce the processing time for manual claims?',
    answer:
      'Manual claims are slow due to documentation gaps. I recommend implementing an AI-Governed Reimbursement Rail:\n\n• Real-time OCR scanning of receipts\n• Automated eligibility verification\n• Immediate feedback to employees on missing documents\n\nThis typically reduces processing cycles by over 60%.',
    tags: ['AI OCR', 'AUTO-VERIFICATION', 'EFFICIENCY'],
  },
  {
    question: 'Our employees find the current health plan too complex.',
    answer:
      "Complexity leads to low engagement. We can simplify this using a Wallet-Based approach:\n\n• Unified digital health wallet\n• Clear balance visibility for outpatient spend\n• Guided care pathways for specific symptoms\n\nSimplifying the 'Access' layer is the first step to better health outcomes.",
    tags: ['SIMPLICITY', 'HEALTH WALLET', 'ENGAGEMENT'],
  },
];

const DexaSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [claimsCount, setClaimsCount] = useState(12);

  const currentChat = chatConversations[currentIndex];

  useEffect(() => {
    let letterIndex = 0;
    setTypedText('');
    setIsTyping(true);
    setClaimsCount(12);

    const typeTimer = setInterval(() => {
      letterIndex += 2;
      const fullAnswer = currentChat.answer;

      if (letterIndex >= fullAnswer.length) {
        setTypedText(fullAnswer);
        setIsTyping(false);
        setClaimsCount(42);
        clearInterval(typeTimer);
      } else {
        setTypedText(fullAnswer.slice(0, letterIndex));
        const progress = letterIndex / fullAnswer.length;
        setClaimsCount(12 + Math.round(30 * progress));
      }
    }, 24);

    return () => clearInterval(typeTimer);
  }, [currentIndex, currentChat.answer]);

  useEffect(() => {
    if (isTyping) return;

    const nextTimer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % chatConversations.length);
    }, 3000);

    return () => clearTimeout(nextTimer);
  }, [isTyping]);

  return (
    <section className="dexa-section">
      <div className="dexa-container">
        <div className="dexa-left">
          <p className="small-text">MEET DEXA</p>
          <h2>The AI Intelligence Layer Behind Healthcare Infrastructure</h2>
          <p className="dexa-lead">
            One AI layer to guide benefits, claims, access, cost, and care decisions.
          </p>
          <p className="dexa-body">
            DEXA is Mentor’s AI healthcare infrastructure intelligence layer. It helps companies, employees, HR teams, finance leaders, providers, insurers, and claims teams understand healthcare benefits, choose the right rail, navigate care, manage claims, control cost, and take the next best action.
          </p>

          <p className="dexa-closer">This is not a chatbot.</p>

          <p className="dexa-body">
            DEXA is built inside Mentor’s healthcare ecosystem. It helps users understand what applies to them, what options are available, which healthcare rail is suitable, what action should be taken next, and when human support is needed.
          </p>

          <ul className="dexa-not-list">
            <li>It is not a doctor.</li>
            <li>It does not replace HR.</li>
            <li>It does not replace claims officers.</li>
            <li>It does not approve claims without rules.</li>
            <li>It does not guess.</li>
          </ul>

          <div>
            <a className="dexa-btn" href="/ai">
              Explore Mentor AI
            </a>
          </div>
        </div>

        <div className="dexa-chat-card">
          <div className="chat-header">
            <span>DEXA AI</span>
            <i className="green-dot"></i>
          </div>

          <div className="chat-question">{currentChat.question}</div>

          <div className="chat-answer">
            <span className="answer-badge">INTELLIGENCE RAIL</span>
            <p className="answer-text">
              {typedText}
              {isTyping && <span className="typing-cursor">|</span>}
            </p>
          </div>

          <div className="chat-tags">
            {!isTyping &&
              currentChat.tags.map((tag, index) => (
                <span key={index} className="tag-pill">
                  {tag}
                </span>
              ))}
          </div>

          <div className="chat-input-box">Ask DEXA anything...</div>

          <div className="chat-footer">
            <span>CLAIMS SETTLED THIS WEEK</span>
            <strong>{claimsCount}</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DexaSection;
