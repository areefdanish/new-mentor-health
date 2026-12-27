import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital } from '@fortawesome/free-solid-svg-icons';



const ZeroBudgetStrategy = () => {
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
                <a href="/rail-wallet-pool">
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Add Wallet-Based Pool</h3>
                </a>
            </article>
            <article className='cards'>
                <a href="/InsuranceRails">
                <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Add Insurance Rail</h3>
                </a>
            </article>
            <article className='cards'>
                <a href="/rail-reimbursement">
                <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Add Reimbursement Rail</h3>
                
                </a>
            </article>
            <p className='statement'>ONE PLATFORM. MULTIPLE BENEFIT MODELS.</p>
        </div>
      </section>
    </div>
  )
}

export default ZeroBudgetStrategy
