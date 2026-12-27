import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt } from '@fortawesome/free-solid-svg-icons';

const MentorDifferenceSection = () => {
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
                <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Smart Insurer Comparison</h3>
                <p>Real-time comparison across multiple insurers and takaful providers</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faEye} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Complete Cost <br /> Transparency</h3>
                <p>Transparent pricing with full cost visibility</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faSignal} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Coverage Comparison Dashboard</h3>
                <p>Side-by-side benefit and coverage comparison</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faArrowTrendUp} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Direct Insurer Access</h3>
                <p>Direct insurer selection without intermediaries</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faBolt} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Instant Policy Activation</h3>
                <p>Instant digital policy activation</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Premium Payment & Tracking</h3>
                <p>Seamless premium payment and tracking</p>
            </article>
        </div>
      </section>
        <div className="sec-close">
            NO INTERMEDIARIES. NO HIDDEN COSTS. NO FORCED STRUCTURES. ONLY CLEAR, DATA-DRIVEN DECISIONS.
        </div>
    </div>
  )
}

export default MentorDifferenceSection
