import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHeart, faNewspaper, faCirclePlus, faHeartPulse, faLayerGroup, faGear, faEye, faSignal, faGlassWater, faTriangleExclamation, faWallet, faClock, faCircleHalfStroke, faArrowTrendUp, faBolt, faMobile, faMicrochip, faHospital, faCapsules, faChess } from '@fortawesome/free-solid-svg-icons';


const ProblemPageDifference = () => {
    return (
        <div>
            <section className='plate'>
                <div className="sec-head">
                    
                    <h2>Different people. Different pain. <br /> One connected infrastructure.
                    </h2>
                    <p className='hero-para2'>Embedded governance and real-time control built for institutional scale.</p>
                </div>
                <div className="grid3">
                    <article className='cards'>
                        <FontAwesomeIcon className='i3d' icon={faChess} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>EMPLOYEES
                        </h3>
                        <p>The employee needs access

                        </p>
                    </article>
                    <article className='cards'>
                        <FontAwesomeIcon className='i3d' icon={faNewspaper} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>HR
                        </h3>
                        <p>HR needs workflow control.

                        </p>
                    </article>
                    <article className='cards'>
                        <FontAwesomeIcon className='i3d' icon={faCircleHalfStroke} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>FINANCE
                        </h3>
                        <p>Finance needs visibility.

                        </p>
                    </article>
                    <article className='cards'>
                        <FontAwesomeIcon className='i3d' icon={faHospital} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>PROVIDERS
                        </h3>
                        <p>Providers need payment clarity.

                        </p>
                    </article>
                    <article className='cards'>
                        <FontAwesomeIcon className='i3d' icon={faGear} style={{ color: "rgb(240, 240, 240)", }} />
                        <h3>CLAIMS TEAMS
                        </h3>
                        <p>Claims teams need structure processing.

                        </p>
                    </article>
                    
                </div>
            <p className='closer'>Mentor does not solve these as separate problems. It connects them into one healthcare operating layer.</p>
            </section>
        </div>
    )
}

export default ProblemPageDifference
