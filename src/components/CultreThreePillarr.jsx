import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules } from '@fortawesome/free-solid-svg-icons';


const CultreThreePillarr = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>OUR CORE PHILOSOPHY</p>
        <h2>Three Pillars Shape How <br /> Mentor Global Works</h2>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faGear} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Value for Clients</h3>
                <p>We exist to create real value for clients, not surface level activity. We solve meaningful problems, simplify complexity, improve outcomes, and build trust through performance.</p>
                <p className='small-text'>PILLAR 01</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faSignal} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Growth for Employees</h3>
                <p>People should grow because they worked at Mentor Global. They should become sharper thinkers, stronger professionals, better builders, and more confident leaders</p>
                <p className='small-text'>PILLAR 02</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faMicrochip} style={{color: "rgb(240, 240, 240)",}} />
                <h3>AI First in Execution</h3>
                <p>AI is not a trend, tool, or side project. It is becoming part of how Mentor Global works, documents, analyzes, serves, automates, learns, and scales.</p>
                <p className='small-text'>PILLAR 03</p>
            </article>
            
        </div>
      </section>
    </div>
  )
}

export default CultreThreePillarr
