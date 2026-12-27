import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import InsuranceRailsHeader from '../components/InsuranceRailsHeader'
import InsuranceProblemSection from '../components/InsuranceProblemSection'
import MentorDifferenceSection from '../components/MentorDifferenceSection'
import InsruanceRailsJourney from '../components/InsruanceRailsJourney'
import InsuranceBestFit from '../components/InsuranceBestFit'
import InsuranceClosing from '../components/InsuranceClosing'
import Footer from '../components/Footer'


const InsuranceRails = () => {
  return (
    <div>
        <Navbar/>
        <Hero3D/>
        <InsuranceRailsHeader/>
        <InsuranceProblemSection/>
        <MentorDifferenceSection/>
        <InsruanceRailsJourney/>
        <InsuranceBestFit/>
        <InsuranceClosing/>
        <Footer/>
    </div>
  )
}

export default InsuranceRails
