import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules, faChess } from '@fortawesome/free-solid-svg-icons';



const DexaAnswer = () => {
  return (
    <div>
      <section className='plate'>
        <div className="sec-head">
        <h2>DEXA Does Not Only <br /> Answer. It Moves Workflows.</h2>
        <p className='hero-para2'>DEXA is not AI chat. This is healthcare operating intelligence that turns data into governed action.</p>
        </div>
        <div className="grid3">
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Understands Requests

</h3>
                <ul className='points'>
                    <li>Reads messy doctor prescriptio</li>
                    <li>Interprets patient queries</li>
                    <li>Extracts bill items</li>
                </ul>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faEye} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Pulls Context

</h3>
                <ul className='points'>
                    <li>Checks available limits</li>
                    <li>Verifies active panel status</li>
                    <li>Finds historical claims</li>
                </ul>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faShieldHeart} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Applies Rules
</h3>
                <ul className='points'>
                    <li>Validates against MOU rates</li>
                    <li>Applies corporate benefit rules</li>
                    <li>Checks medical necessity</li>
                </ul>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faArrowTrendUp} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Recommends Next Action</h3>
                <ul className='points'>
                    <li>Routes to medical officer</li>
                    <li>Approves cashless</li>
                    <li>Calculates exact payable</li>
                </ul>
            </article>
            <article className='cards'>
                <FontAwesomeIcon className='i3d' icon={faWallet} style={{color: "rgb(240, 240, 240)",}} />
                <h3>Records Audit Trail</h3>
                <ul className='points'>
                    <li>Logs decision logic</li>
                    <li>Records timestamped actions </li>
                    <li>Ensures compliance</li>
                </ul>
            </article>
            
        </div>
      </section>
    </div>
  )
}

export default DexaAnswer
