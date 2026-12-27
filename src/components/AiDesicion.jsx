import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital } from '@fortawesome/free-solid-svg-icons';


const AiDesicion = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        
        <h2>From Fragmented Inputs <br /> to Clear Decisions</h2>
        <p className='hero-description'>DEXA turns scattered healthcare inputs into structured recommendations. It interprets business context, employee needs, benefit design, policy rules, claims patterns, provider access, funding models, and wellness signals across one governed system.</p>
        <ul className='chips-row'>
            <li>COST</li>
            <li>CLAIMS</li>
            <li>CARE</li>
            <li>POLICY</li>
            <li>RISK</li>
        </ul>
        </div>
        <div className="grid3">
            <article className='cards'>
           
                <FontAwesomeIcon className='i3d' icon={faTriangleExclamation} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Diagnose the Real Problem</h3>
                <p className='hero-description'>DEXA identifies whether the issue is rising premiums, manual reimbursement, employee confusion, provider access gaps, claims leakage, poor utilization visibility, delayed care, or lack of preventive engagement.</p>
        
            </article>
            <article className='cards'>
          
                <FontAwesomeIcon className='i3d' icon={faGear} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Recommend the Right Rail</h3>
                <p className='hero-description'>DEXA guides users toward the most suitable Mentor rail, including Insurance Rail, Wallet-Based Pool Management, Reimbursement Rail, Zero Budget Access, Health Credit, Wellness and Preventive Care, or a hybrid model.</p>
           
            </article>
            <article className='cards'>

                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Answer Benefit Questions</h3>
                <p className='hero-description'>DEXA explains eligibility, coverage, limits, dependents, provider access, wallet usage, claim requirements, health credit rules, and wellness options in simple language.</p>
                
          
            </article>
            <article className='cards'>
                
                <FontAwesomeIcon className='i3d' icon={faGear} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Guide Claims and Reimbursement</h3>
                <p className='hero-description'>DEXA helps users understand claim status, required documents, missing information, approval stages, reimbursement pathways, and what action is needed next.</p>
                
            
            </article>
            <article className='cards'>
                
                <FontAwesomeIcon className='i3d' icon={faCircleHalfStroke} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Surface Cost Drivers</h3>
                <p className='hero-description'>DEXA helps leadership and finance understand where healthcare money is going across insurance, OPD, IPD, pharmacy, labs, claims, wallet usage, reimbursements, and wellness gaps.</p>
                
               
            </article>
            <article className='cards'>
                
                <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Strengthen Governance</h3>
                <p className='hero-description'>DEXA supports better healthcare governance through rule-based guidance, policy interpretation, role-based visibility, escalation pathways, and workflow intelligence.</p>
                
                
            </article>
            
        </div>
      </section>
    </div>
  )
}

export default AiDesicion
