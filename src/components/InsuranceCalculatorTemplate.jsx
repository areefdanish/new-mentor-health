import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faHospital, faChessPawn, faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
const InsuranceCalculatorTemplate = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        
        <h2>Templates</h2>
        
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Census Template</h3>
                <p>Employee Data Excel Template</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faLayerGroup} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Benefit Structure</h3>
                <p>Plan configuration template</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faCircleArrowRight} style={{color: "rgb(240, 240, 240)",}} />
                <h3>BORL Template</h3>
                <p>Broker-On-Record Letter Word file</p>
            </article>
            
        </div>
      </section>
       
    </div>
  )
}

export default InsuranceCalculatorTemplate
