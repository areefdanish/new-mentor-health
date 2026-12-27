import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faHospital, faChessPawn } from '@fortawesome/free-solid-svg-icons';
const WalletStrategy = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>STRATEGIC CAPABILITIES</p>
        <h2>How Wallet-Based Pool <br /> Management Functions</h2>
        <p className='hero-para2'>Governance is not a report. It is built into how money moves.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faClock} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Funding Timing Control</h3>
                <p>Release funds when needed. No locked annual premium cycles.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faArrowTrendUp} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Smart Allocation Rules</h3>
                <p>Distribute budgets across departments and categories. Aligned to workforce structure.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Policy-Driven Design</h3>
                <p>Rules are embedded into the system. No manual enforcement. No leakage.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faHospital} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Department-Level Limits</h3>
                <p>Control spend at business unit level. Align budgets with operational priorities.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faChessPawn} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Employee-Level Caps</h3>
                <p>Set usage boundaries per employee. Balance access with control.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faGlassWater} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Utilization Governance</h3>
                <p>Track and manage spend in real time. No surprises at the end of the year.</p>
            </article>
        </div>
      </section>
        <div className="sec-close">
            NO INTERMEDIARIES. NO HIDDEN COSTS. NO FORCED STRUCTURES. ONLY CLEAR, DATA-DRIVEN DECISIONS.
        </div>
    </div>
  )
}

export default WalletStrategy
