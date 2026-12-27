import React from 'react'

const AiChatBot = () => {
  return (
    <div>
      <section className='plate'>
        <div className="two-column-layout">
            {/* Left Side Sticky Heading */}
            <div className="left-heading-column">
              
              <h2>
               This is not a chatbot.
              </h2>
                <p className='hero-description'>DEXA is built inside Mentor’s healthcare ecosystem. It helps users understand what applies to them, what options are available, which healthcare rail is suitable, what action should be taken next, and when human support is needed.</p>
              
            </div>
            {/* right side points */}
            <div>
                
              
          <ul className="points">
            
              <li>It is not a doctor.</li>
              <li>It does not replace HR.</li>
              <li>It does not replace claims officers</li>
              <li>It does not approve claims without rules.</li>
              <li>It does not guess.</li>
          
          </ul>
          

          
        </div>
          </div>

        </section>
    </div>
  )
}

export default AiChatBot
