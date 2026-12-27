import React from 'react'

const DexaJourney = () => {
    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    };
    return (
        <div>
            <section className="plate">
                <div className="sec-head">

                    <h2>One Patient Journey. Every Stakeholder Connected.</h2>
                </div>

                <div className="parent">
                    {/* Existing Classes: .steps aur .boxes.stop */}
                    <div className="steps">
                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>1</b>
                            <h3>Patient searches for hernia surgery.
                            </h3>
                            <p className='small-text'>DEXA AUCTION</p>
                            <p className='hero-description'>DEXA shows hospitals, doctors, prices, packages, eligibility, and payable amount.

                            </p>
                        </div>

                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>2</b>

                            <h3>Patient uploads medical history.
                            </h3>

                            <p className='small-text'>DEXA AUCTION</p>
                            <p className='hero-description'>DEXA sends case to selected hospitals.

                            </p>
                        </div>

                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>3</b>

                            <h3>Hospitals send estimates.
                            </h3>


                            <p className='small-text'>DEXA AUCTION</p>
                            <p className='hero-description'>DEXA compares offers.

                            </p>
                        </div>

                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>4</b>

                            <h3>Patient books.
                            </h3>


                            <p className='small-text'>DEXA AUCTION</p>
                            <p className='hero-description'>DEXA triggers authorization if covered.</p>
                        </div>
                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>5</b>

                            <h3>Provider uploads bill after treatment.
                            </h3>


                            <p className='small-text'>DEXA AUCTION</p>
                            <p className='hero-description'>DEXA validates bill against MOU, rate sheet, package, authorization, and rules.</p>
                        </div>
                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>6</b>
                            <p className='small-text'>DEXA AUCTION</p>
                            <p className='hero-description'>DEXA calculates patient payable amount & explains deductions.</p>
                        </div>
                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>4</b>
                            <p className='small-text'>DEXA AUCTION</p>

                            
                            <p className='hero-description'>DEXA notifies finance & leadership sees the full journey.</p>
                        </div>


                    </div>


                </div>
            </section>
            <p clasName="closer">That is healthcare operating intelligence.</p>
        </div>
    )
}

export default DexaJourney
