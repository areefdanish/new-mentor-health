import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital } from '@fortawesome/free-solid-svg-icons';

const DexaClaim = () => {
  return (
    <div>
      <section className='plate'>
              <div className="sec-head">
              <p className='small-text'>DEXA BILL INTELLIGENCE

</p>
              <h2>Claim Leakage Prevention <br /> Before the Claim Is Born</h2>
              <p className='hero-para2'>Most claim leakage starts at bill submission. DEXA checks hospital, lab, pharmacy, clinic, and diagnostic bills at upload and compares every billed item against approved rate sheets, MOU terms, package rates, discount rules, authorization limits, and benefit rules.</p>
              </div>
              <div className="grid3">
                  <article className='cards'>
                     
                      <FontAwesomeIcon className='i3d' icon={faSignal} style={{color: "rgb(240, 240, 240)",}} />
                      <h3>Rate Sheet Mismatch</h3>
                      <p>CBC billed at PKR 2,000. Approved rate is PKR 1,200. Deduct PKR 800.</p>
                
                  </article>
                  <article className='cards'>
                      
                      <FontAwesomeIcon className='i3d' icon={faHospital} style={{color: "rgb(240, 240, 240)",}} />
                      <h3>Room Entitlement</h3>
                      <p>Private room charged. Member entitled to semi private. Difference is patient payable.

</p>
                   
                  </article>
                  <article className='cards'>
                      
                      <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
                      <h3>Duplicate Billing</h3>
                      <p>Surgery package includes OT, anesthesia, nursing. Duplicate charges detected.</p>
                     
                  </article>
                  <article className='cards'>
                    
                      <FontAwesomeIcon className='i3d' icon={faTriangleExclamation} style={{color: "rgb(240, 240, 240)",}} />
                      <h3>Authorization Limit</h3>
                      <p>Final bill exceeds authorization by PKR 85,000. Additional approval required.</p>
                      
                      
                  </article>
              </div>
                  <ul className='chips-row'>
                    <li>Stops overbilling</li>
                    <li>Reduces claim disputes</li>
                    <li>Improves provider discipline</li>
                    <li>Protects employers</li>
                    <li>Exact payable amount</li>
                    <li>Creates audit trail</li>
                  </ul>
            </section>
    </div>
  )
}

export default DexaClaim
