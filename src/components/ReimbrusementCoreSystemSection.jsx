import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital } from '@fortawesome/free-solid-svg-icons';


const ReimbrusementCoreSystemSection = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>THE MENTOR DIFFERENCE</p>
        <h2>Take Control of Your <br /> Insurance Decisions</h2>
        <p className='hero-para2'>Insurance becomes structured, transparent, and data-driven.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faMobile} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Digital claim submission</h3>
                <p>Employees submit claims anytime through app</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faMicrochip} style={{color: "rgb(240, 240, 240)",}} />
                <h3>AI-based eligibility validation</h3>
                <p>Claims checked instantly against defined rules</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faHospital} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Panel and non-panel support</h3>
                <p>Use network hospitals or any provider</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faEye} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Real-time claim tracking</h3>
                <p>HR and finance monitor status live</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Wallet-based reimbursement</h3>
                <p>Funds credited digitally with full control</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faLayerGroup} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Bulk disbursement and reconciliation</h3>
                <p>Pay all employees in one structured action</p>
            </article>
        </div>
      </section>
        <div className="sec-close">
            FULL DIGITAL CONTROL • REAL-TIME VISIBILITY • FLEXIBLE REIMBURSEMENT EXECUTION
        </div>
    </div>
  )
}

export default ReimbrusementCoreSystemSection
