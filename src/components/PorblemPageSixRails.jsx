import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules, faChess } from '@fortawesome/free-solid-svg-icons';



const PorblemPageSixRails = () => {
  return (
    <div>
      <section className='plate'>
                <div className="sec-head">
                    
                    <h2>Six rails. One ecosystem.
                    </h2>
                    <p className='hero-para2'>Each organization can build the structure it needs, but every rail runs on the same core principles:</p>
                    <ul className='chips-row'>
                        <li>GOVERNANCE</li>
                        <li>VISIBILITY</li>
                        <li>FLEXIBILITY</li>
                        <li>DIGITAL EXECUTION</li>
                        <li>BETTER HUMAN EXPERIENCE</li>
                    </ul>
                </div>
                <div className="grid3">
                    <article className='cards'>
                        <a href="/InusranceRails">
                        <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>Insurance Rail
                        </h3>
                        <p>For structured risk transfer with transparent insurer selection

                        </p>
                        </a>
                    </article>
                    <article className='cards'>
                        <a href="/rail-wallet-pool">
                        <FontAwesomeIcon className='i3d' icon={faWallet} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>Wallet-Based Pool
                        </h3>
                        <p>For real time utilization control and liquidity visiblity

                        </p>
                        </a>
                    </article>
                    <article className='cards'>
                        <a href="/rail-reimbursement">
                        <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>Reimbursement Rail
                        </h3>
                        <p>For digital Claims, audit trails, and approval governance 

                        </p>
                        </a>
                    </article>
                    <article className='cards'>
                        <a href="/rail-zero-budget">
                        <FontAwesomeIcon className='i3d' icon={faBolt} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>Zero Budget Access
                        </h3>
                        <p>For employee savings and access without empolyer funding

                        </p>
                        </a>
                    </article>
                    <article className='cards'>
                        <a href="/rail-health-credit">
                        <FontAwesomeIcon className='i3d' icon={faWallet} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>Health Credit
                        </h3>
                        <p>For treat-now-pay-later access with goverened employer-backed exposure

                        </p>
                        </a>
                    </article>
                    <article className='cards'>
                        <a href="/rail-wellness">
                        <FontAwesomeIcon className='i3d' icon={faHeartPulse} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>Wellness and Preventive
                        </h3>
                        <p>For early risk detection, engagement, and long-term cost optimzation 

                        </p>
                        </a>
                    </article>
                    
                </div>
            
            </section>
    </div>
  )
}

export default PorblemPageSixRails
