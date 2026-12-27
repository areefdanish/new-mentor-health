import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules } from '@fortawesome/free-solid-svg-icons';


const HealthCreditCoreSystem = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>CORE SYSTEM CAPABILITIES</p>
        <h2>Built for liquidity,<br />  control, and continuity</h2>
        <p className='hero-para2'>Embedded governance and real-time control built for institutional scale.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Employer-backed credit line</h3>
                <p>Structured limit assigned based on KYC and risk</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faBolt} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Instant cashless access</h3>
                <p>Employees receive treatment without upfront payment</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faHospital} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Corporate negotiated rates</h3>
                <p>Lower cost compared to retail pricing</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faClock} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Flexible repayment cycles</h3>
                <p>15, 30, or 45 day settlement windows</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Structured benefit control</h3>
                <p>Employer defines limits and rules</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faEye} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Full transaction tracking</h3>
                <p>Every credit usage is visible and auditable</p>
            </article>
        </div>
      </section>
        <div className="sec-close">
            INSTANT ACCESS. DEFERRED PAYMENT. CONTROLLED EXPOSURE.
        </div>
    </div>
  )
}

export default HealthCreditCoreSystem
