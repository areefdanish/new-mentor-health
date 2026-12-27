import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules } from '@fortawesome/free-solid-svg-icons';



const ZeroBudgetCoreSystem = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>CORE SYSTEM CAPABILITIES</p>
        <h2>Built for access, <br /> savings, and simplicity</h2>
        <p className='hero-para2'>Embedded governance and real-time control built for institutional scale.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faHospital} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Negotiated hospital discounts</h3>
                <p>Access corporate pricing instead of retail</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faCapsules} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Discounted pharmacy and lab services</h3>
                <p>Lower cost on everyday healthcare</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faMobile} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Teleconsultation access</h3>
                <p>Immediate doctor access without hospital visit</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{color: "rgb(240, 240, 240)",}} />
                <h3>OPD access across network</h3>
                <p>Structured outpatient care availability</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Personal digital health wallet</h3>
                <p>Employees control spending and top-ups</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Zero budget exposure for employer</h3>
                <p>No liability, no claim risk, no funding</p>
            </article>
        </div>
      </section>
        <div className="sec-close">
            EMPLOYEES PAY. EMPLOYEES SAVE. COMPANY TAKES ZERO FINANCIAL RISK.
        </div>
    </div>
  )
}

export default ZeroBudgetCoreSystem
