import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules, faChess } from '@fortawesome/free-solid-svg-icons';


const WellnessCareCoreSystem = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>CORE SYSTEM CAPABILITIES</p>
        <h2>Built for engagement, <br /> measurement, and outcomes
</h2>
        <p className='hero-para2'>Embedded governance and real-time control built for institutional scale.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faSignal} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Preventive health tracking
</h3>
                <p>Access corporate pricing instead of retaiMonitor employee health trends over time

</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faTriangleExclamation} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Risk identification engine
</h3>
                <p>Early detection of potential health issues

</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faChess} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Engagement programs
</h3>
                <p>Structured participation across workforce

</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faGear} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Integrated care access
</h3>
                <p>Seamless transition from consultation to treatment

</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faCircleHalfStroke} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Corporate-level dashboards
</h3>
                <p>Track utilization and outcomes

</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faMicrochip} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Measurable impact analytics
</h3>
                <p>Link wellness to cost reduction and productivity

</p>
            </article>
        </div>
      </section>
        <div className="sec-close">
            EARLY DETECTION. CONTINUOUS ENGAGEMENT. MEASURABLE OUTCOMES.
        </div>
    </div>
  )
}

export default WellnessCareCoreSystem
