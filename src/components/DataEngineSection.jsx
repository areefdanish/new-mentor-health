import React, { useState } from 'react';
import { color } from 'three/src/nodes/tsl/TSLCore.js';
import cardimage from '../assets/ai-governance-matrix.jpg'

const sidebarTabs = [
  { id: '', label: 'Overview' },
  { id: 'claims', label: 'Claims' },
  { id: 'wallet', label: 'Wallet & Benefits' },
  { id: 'reimb', label: 'Reimbursements' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'risk', label: 'Risk & Governance' },
  { id: 'well', label: 'Wellness' },
  { id: 'reports', label: 'Reports' },
  { id: 'policy', label: 'Policy Management' },
  { id: 'settings', label: 'Settings' },
];

const matrixNodes = [
  { title: 'INSURANCE', desc: 'Policy coverage & plan limits' },
  { title: 'WALLET POOL', desc: 'Real-time employee balances' },
  { title: 'REIMBURSEMENT', desc: 'OCR receipt audit & payout' },
  { title: 'CLAIMS ENGINE', desc: 'Instant auto-adjudication' },
  { title: 'UTILIZATION', desc: 'Department spend tracking' },
  { title: 'RISK SIGNALS', desc: 'Fraud & high-cost alerts' },
  { title: 'BURN FORECAST', desc: 'Predictive liquidity modeling' },
  { title: 'POLICY RULES', desc: 'Automated compliance checks' },
];

const DataEngineSection = () => {
  const [activeTab, setActiveTab] = useState('');

  const getWidgetClass = (tags) => {
    if (!activeTab || activeTab === 'settings') return 'db-widget';
    if (activeTab === 'reports' && tags.includes('analytics')) return 'db-widget highlight';
    if (tags.includes(activeTab)) return 'db-widget highlight';
    return 'db-widget dimmed';
  };

  return (
    <section className="data-section" id="bento">
      <div className="data-container">
        {/* 1. TOP ROW: Left Card + Right Interactive Dashboard */}
        <div className="data-top-grid">
          <div className="data-left-card">
            <p className="small-text">ONE DATA ENGINE</p>
            <h2>Complete Governance Visibility</h2>
            <p className="data-lead">Every rail feeds into one unified data engine.</p>

            <ul className="data-no-list">
              <li>NO SCATTERED SPREADSHEETS</li>
              <li>NO FRAGMENTED VENDOR REPORTS</li>
              <li>NO BLIND DECISION MAKING</li>
            </ul>

            <div className="data-bottom-notes">
              <p>Visibility creates control.</p>
              <p>Control creates optimization.</p>
            </div>
          </div>

          <div className="db-window">
            <div className="db-topbar">
              <div className="db-dots">
                <i></i>
                <i></i>
                <i></i>
              </div>
              <span>Mentor Health</span>
            </div>

            <div className="db-layout">
              <div className="db-sidebar">
                <div className="db-brand">mentor health</div>

                <div className="db-menu">
                  {sidebarTabs.map((tab) => (
                    <button
                      key={tab.label}
                      type="button"
                      className={activeTab === tab.id ? 'db-tab active' : 'db-tab'}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="db-user">
                  <b>Admin User</b>
                  <span>Super Admin</span>
                </div>
              </div>

              <div className="db-main">
                <div className="db-header">
                  <div>
                    <h3>Dashboard Overview</h3>
                    <p>Welcome back, here's what's happening with your health plan today.</p>
                  </div>
                  <span className="db-date">Apr 01, 2025 - Apr 30, 2025</span>
                </div>

                <div className="db-kpis">
                  <div className="db-kpi-box">
                    <h4>Total Spend (PKR)</h4>
                    <b>Rs. 86,450,000</b>
                    <small>
                      <span className="up">↑ 12.5%</span> vs last month
                    </small>
                  </div>
                  <div className="db-kpi-box">
                    <h4>Total Claims</h4>
                    <b>2,845</b>
                    <small>
                      <span className="up">↑ 8.2%</span> vs last month
                    </small>
                  </div>
                  <div className="db-kpi-box">
                    <h4>Active Members</h4>
                    <b>8,620</b>
                    <small>
                      <span className="up">↑ 3.4%</span> vs last month
                    </small>
                  </div>
                  <div className="db-kpi-box">
                    <h4>Savings (PKR)</h4>
                    <b>Rs. 6,750,000</b>
                    <small>
                      <span className="up">↑ 15.3%</span> vs last month
                    </small>
                  </div>
                </div>

                <div className="db-widgets-grid">
                  <div className={getWidgetClass('claims')}>
                    <h4>Insurance Claims</h4>
                    <b>1,247</b>
                    <small>Claims Submitted</small>
                    <div className="db-kv">
                      <span>Approved</span>
                      <span>1,058 (84.8%)</span>
                    </div>
                    <div className="db-kv">
                      <span>Settled Amount</span>
                      <span>Rs. 45,680,000</span>
                    </div>
                  </div>

                  <div className={getWidgetClass('analytics')}>
                    <h4>Real Time Healthcare Spend Visibility</h4>
                    <b>Rs. 86,450,000</b>
                    <small>Total Spend</small>
                    
                  </div>

                  <div className={getWidgetClass('analytics')}>
                    <h4>Department Level Utilization Tracking</h4>
                    <ul className="db-dept-list">
                      <li>
                        <span>
                          <i style={{ background: '#0048ff' }}></i>Operations
                        </span>
                        <b>28%</b>
                      </li>
                      <li>
                        <span>
                          <i style={{ background: '#8f91ff' }}></i>Sales
                        </span>
                        <b>22%</b>
                      </li>
                      <li>
                        <span>
                          <i style={{ background: '#6bdfab' }}></i>IT
                        </span>
                        <b>18%</b>
                      </li>
                      <li>
                        <span>
                          <i style={{ background: '#ff6f43' }}></i>HR
                        </span>
                        <b>10%</b>
                      </li>
                    </ul>
                  </div>

                  <div className={getWidgetClass('risk')}>
                    <h4>Employee Risk Pattern Analysis</h4>
                    <b style={{ color: '#ff6f43' }}>Medium Risk</b>
                    <small>Risk Score 68/100</small>
                    
                  </div>

                  <div className={getWidgetClass('reimb wallet')}>
                    <h4>Reimbursement Payouts</h4>
                    <b>Rs. 16,250,000</b>
                    <small>
                      Total Payouts · <span className="up">↑ 10.6%</span>
                    </small>
                  </div>

                  <div className={getWidgetClass('wallet risk')}>
                    <h4>Credit Exposure</h4>
                    <b>Rs. 12,750,000</b>
                    <small>
                      Outstanding · <span className="dn">↓ 5.4%</span>
                    </small>
                  </div>

                  <div className={getWidgetClass('wallet analytics')}>
                    <h4>Burn Rate Forecasting</h4>
                    <b>Rs. 2.15M / day</b>
                    <small>Projected (30d): Rs. 64.5M</small>
                  </div>

                  <div className={getWidgetClass('analytics')}>
                    <h4>Trend Analysis for Annual Planning</h4>
                    <b>
                      <span className="up">↑ 14.8%</span>
                    </b>
                    <small>Projected Spend Increase</small>
                  </div>

                  <div className={getWidgetClass('wallet')}>
                    <h4>OPD and Pharmacy Spend</h4>
                    <b>Rs. 18,920,000</b>
                    <small>
                      Total OPD Spend · <span className="up">↑ 9.7%</span>
                    </small>
                  </div>

                  <div className={getWidgetClass('well')}>
                    <h4>Preventive Care Metrics</h4>
                    <b style={{ color: '#6bdfab' }}>72%</b>
                    <small>
                      Utilization Rate · <span className="up">↑ 11%</span>
                    </small>
                  </div>

                  <div className={getWidgetClass('risk')}>
                    <h4>Risk Score</h4>
                    <b style={{ color: '#ff6f43' }}>68 / 100</b>
                    <small>Medium Risk Level</small>
                  </div>

                  <div className={getWidgetClass('policy')}>
                    <h4>Policy Effectiveness Measurement</h4>
                    <b>91%</b>
                    <small>
                      <span className="up">↑ 7%</span> vs last month
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. MIDDLE BENTO + BLUE BANNER (Sab par hover blur effect) */}
        <div className="ai-hover-group">
          <div className="ai-bento-grid">
            <div className="ai-bento-left">
              <div className="ai-gov-banner hover-card">
                <p className="data-eyebrow">AI GOVERNANCE LAYER</p>
                <h2>From Automation To Intelligence</h2>
                <p className="data-lead">
                  Mentor integrates AI across the healthcare lifecycle, streamlining decisions and strengthening institutional control.
                </p>
                <span className="ai-live-pill">
                  <i></i> INTELLIGENCE ACTIVE
                </span>
              </div>

              <div className="ai-four-cards">
                <div className="ai-mini-card hover-card">
                  <h3>CLAIMS INTELLIGENCE</h3>
                  <p>Automates document reading, validation, duplicate detection, and policy rule enforcement.</p>
                </div>
                <div className="ai-mini-card hover-card">
                  <h3>RISK ANALYTICS</h3>
                  <p>Identify high-cost cases early, flag anomalies, and monitor fraud indicators.</p>
                </div>
                <div className="ai-mini-card hover-card">
                  <h3>PREDICTIVE PLANNING</h3>
                  <p>Improves burn forecasting, premium simulation, pool sustainability modeling, and cost trend prediction.</p>
                </div>
                <div className="ai-mini-card hover-card">
                  <h3>OPERATIONAL AUTOMATION</h3>
                  <p>Supports approval routing, auto eligibility validation, and real-time authorization.</p>
                </div>
              </div>
            </div>

            <div className="ai-matrix-card hover-card">
              <img src={cardimage} alt="" />
            </div>
          </div>

          <div className="ai-blue-banner hover-card">
            <p>AI does not replace governance. It strengthens it.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataEngineSection;
