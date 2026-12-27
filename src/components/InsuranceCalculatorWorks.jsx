import React from 'react'

const InsuranceCalculatorWorks = () => {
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
                    
                    <h2>How it works</h2>
                </div>

                <div className="parent">
                    {/* Existing Classes: .steps aur .boxes.stop */}
                    <div className="steps">
                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>1</b>
                            <p className='small-text'>STEP 01</p>
                            <h3>Submit Data
                            </h3>
                            <p className='hero-description'>Enter company details, census, and benefit preferences.

</p>
                        </div>

                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>2</b>
                            <p className='small-text'>STEP 02</p>

                            <h3>Get Modeled Price

                            </h3>
                            <p className='hero-description'>Receive an intelligent premium estimate based on your workforce.

</p>
                        </div>

                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>3</b>
                            <p className='small-text'>STEP 03</p>

                            <h3>Authorize Mentor


                            </h3>
                            <p className='hero-description'>Sign the BORL and let Mentor negotiate on your behalf.

</p>
                        </div>

                        <div className="boxes stop" onMouseMove={handleMouseMove}>
                            <b>4</b>
                            <p className='small-text'>STEP 04</p>

                            <h3>Lock & Activate


                            </h3>
                            <p className='hero-description'>Lock pricing, receive formal quote, and activate coverage.</p>
                        </div>

                        
                    </div>

                    
                </div>
            </section>
        </div>
    )
}

export default InsuranceCalculatorWorks
