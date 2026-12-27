import React from 'react'
import Navbar from '../components/Navbar'
import SolutionHeader from '../components/SolutionHeader'
import SolutionRailsSection from '../components/SolutionRailsSection'
import SolutionCorporateHealthBenefitSection from '../components/SolutionCorporateHealthBenefitSection'
import SolutionClosingSection from '../components/SolutionClosingSection'
import Footer from '../components/Footer'

const Solution = () => {
  return (
    <div>
      <Navbar/>
      <SolutionHeader/>
      <SolutionRailsSection/>
      <SolutionCorporateHealthBenefitSection/>
      <SolutionClosingSection/>
      <Footer/>
    </div>
  )
}

export default Solution
