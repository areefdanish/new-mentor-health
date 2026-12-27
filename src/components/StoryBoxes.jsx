import React from 'react'
import articleimg from '../assets/complexity (1).jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke } from '@fortawesome/free-solid-svg-icons';


const StoryBoxes = () => {
  return (
    <div>
      <section className="story" id="story">
        <div className="story-section" id="track">
          <article className="box">
            <div className="box-text">
              <p className="small-text">THE REALITY</p>
              <h2>Corporate Healthcare Is Structurally Fragemented</h2>
              <p className="lead">What looks like a system is actually a set of disconnected processes.</p>
              <p style={{ color: 'var(--white)' }}>You are not managing healthcare. You are coordinating disconnected services.</p>
              <p>Insurance sits with one provider. Claims are handled somewhere else. Wellness runs outside your system. Reimbursements remain manual. OPD, pharmacy, and lab access operate independently. There is no single system. No shared visibility. No real-time control.</p>
              <p className="closer">
                You Are Not Running A System.<br />You Are Manging Chaos.
              </p>
            </div>
            <div className="cells">
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{color: "rgb(240, 240, 240)",}} />

                <strong>Insurance</strong>
                <span className="cap">LIMITED VISIBILITY INTO PRICING AND USAGE</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{ color: "rgb(240, 240, 240)" }} />
                <strong>Claims</strong>
                <span className="cap">DELAYS AND INCONSISTENT PROCESSING</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{ color: "rgb(240, 240, 240)" }} />
                <strong>Reimbursements</strong>
                <span className="cap">MANUAL WORKFLOWS CREATE LEAKAGE</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faHeartPulse} style={{ color: "rgb(240, 240, 240)" }} />
                <strong>Wellness</strong>
                <span className="cap">DISCONNECTED FROM ACTUAL HEALTHCARE SPEND</span>
              </div>
              
            </div>
          </article>
          <article className="box wide">
            <div className="box-text">
              <p className="small-text">WHAT THIS CREATES</p>
              <h2>Complexity That You Cannot Control</h2>
              <p className="lead">More systems do not create control. They create operational overload and financial blind spots.</p>
              <p className="closer">
                You Cannot Control<br />What You Cannot See.
              </p>
              <p>This is where cost starts to drift. And where control is lost.</p>
            </div>
            <div className="columns3">
              <div className="colbox spot">
                <FontAwesomeIcon className='i3d' icon={faLayerGroup} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Administrative Overload</h3>
                <ul>
                  <li><b>1</b>Systems that do not talk to each other</li>
                  <li><b>2</b>Contracts that operate independently</li>
                  <li><b>3</b>Reports that cannot be reconciled</li>
                  <li><b>4</b>Data that cannot be unified</li>
                </ul>
              </div>
              <div className="colbox spot">
                <FontAwesomeIcon className='i3d' icon={faGear} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Operational Burden</h3>
                <ul>
                  <li><b>HR</b>Spends time coordinating vendors instead of managing people</li>
                  <li><b>FINANCE</b>Tracks variance without full cost visibility</li>
                  <li><b>LEADERSHIP</b>Makes decisions without reliable data</li>
                </ul>
              </div>
              <div className="colbox spot">
                <FontAwesomeIcon className='i3d' icon={faEye} style={{color: "rgb(240, 240, 240)",}} />
                <h3>The Blind Spot</h3>
                <ul>
                  <li>No unified view of total healthcare spend</li>
                  <li>No real-time visibility into utilization</li>
                  <li>No early detection of high-cost risk</li>
                  <li>No predictive insight for planning</li>
                </ul>
              </div>
            </div>
            <figure>
              <img src={articleimg} alt="Systems Chaos" width="848" height="1000" loading="lazy" />
            </figure>
          </article>
          <article className="box">
            <div className="box-text">
              <p className="small-text">WHAT IT’S COSTING YOU</p>
              <h2>You Are Paying More Than You Should</h2>
              <p className="lead">When systems are disconnected, cost doesn’t just increase. It becomes invisible.</p>
              <p>Leakage goes undetected. Approvals slow down. Manual processes consume time. There is no burn rate visibility. No early warning for high-cost cases. No ability to predict next year’s spend. You are not controlling cost. You are reacting to it.</p>
              <p className="closer">This is where healthcare becomes unpredictable.</p>
            </div>
            <div className="cells">
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faSignal} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Rising Premiums</strong>
                <span className="cap">ANNUAL INCREASES WITH NO CLEAR DRIVERS</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faGlassWater} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Pool Depletion</strong>
                <span className="cap">BUDGETS EXHAUSTED FASTER THAN EXPECTED</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faLayerGroup} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Administrative Overload</strong>
                <span className="cap">HR AND FINANCE TIME CONSUMED IN OPERATIONS</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faTriangleExclamation} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Reactive Decisions</strong>
                <span className="cap">NO FORECASTING. NO FORWARD PLANNING</span>
              </div>
            </div>
          </article>
          <article className="box">
            <div className="box-text">
              <p className="small-text">THE EMPLOYEE EXPERIENCE</p>
              <h2>Friction at the Point of Care.</h2>
              <p className="lead">Employees feel the breakdown directly.</p>
              <p>What should be a benefit becomes a source of stress. Access is unclear. Payments are unpredictable. Support is inconsistent.</p>
              <div className="stack" style={{ gap: '8px' }}>
                <span className="cap">BUSINESS IMPACT</span>
                <ul className="impact">
                  <li>Stress increases</li>
                  <li>Absenteeism rises</li>
                  <li>Productivity drops</li>
                </ul>
              </div>
              <p className="closer">Your healthcare system is creating friction, not value.</p>
            </div>
            <div className="cells">
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Cash Payments at Hospitals</strong>
                <span>Employees pay upfront for covered care</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faClock} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Delayed Reimbursements</strong>
                <span>Weeks of waiting for approvals</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{color: "rgb(240, 240, 240)",}} />
                <strong>Limited OPD and pharmacy</strong>
                <span>Access stops beyond hospitalization</span>
              </div>
              <div className="cell spot">
                <FontAwesomeIcon className='i3d' icon={faCircleHalfStroke} style={{color: "rgb(240, 240, 240)",}} />
                <strong>No Visibility of Limits</strong>
                <span>Employees don’t know what’s left</span>
              </div>
              
            </div>
          </article>
        </div>
        <div className="progress" aria-hidden="true">
          <i id="storyBar"></i>
        </div>
      </section>
    </div>
  )
}

export default StoryBoxes
