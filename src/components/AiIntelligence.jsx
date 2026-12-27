import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules } from '@fortawesome/free-solid-svg-icons';



const AiIntelligence = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <p className='small-text'>CORE SYSTEM CAPABILITIES</p>
        <h2>Built for access, <br /> savings, and simplicity</h2>
        <p className='hero-para2'>Embedded governance and real-time control built for institutional scale.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{color: "rgb(240, 240, 240)",}} />
                <h3>INSURANCE RAIL</h3>
                <p>DEXA helps users understand conventional insurance, takaful, premium, contribution, benefit structure, insurer comparison, BORL flow, quotation logic, and policy decision pathways.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>WALLET-BASED POOL MANAGEMENT</h3>
                <p>DEXA helps organizations understand budget allocation, pool utilization, employee limits, department caps, category rules, burn rate, and real-time spending visibility.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faCirclePlus} style={{color: "rgb(240, 240, 240)",}} />
                <h3>REIMBURSEMENT RAIL</h3>
                <p>DEXA explains claim submission, required documents, approval stages, reimbursement status, payout pathways, policy rules, and how manual claims can become structured digital workflows.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faBolt} style={{color: "rgb(240, 240, 240)",}} />
                <h3>ZERO BUDGET ACCESS</h3>
                <p>DEXA explains how companies can enable employees to access healthcare at negotiated or discounted rates without directly funding benefits or carrying upfront financial exposure.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>HEALTH CREDIT</h3>
                <p>DEXA helps users understand eligibility, approved healthcare services, available limit, controlled exposure, repayment logic, settlement cycles, and when health credit may be suitable.</p>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faHeartPulse} style={{color: "rgb(240, 240, 240)",}} />
                <h3>WELLNESS AND PREVENTIVE CARE</h3>
                <p>DEXA supports health risk assessment, preventive care guidance, screening recommendations, wellness participation, risk signals, and long-term workforce health visibility.</p>
            </article>
        </div>
      </section>
    </div>
  )
}

export default AiIntelligence
