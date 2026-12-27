import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import DexaUseCasesHeader from '../components/DexaUseCasesHeader'
import DexaAnswer from '../components/DexaAnswer'
import DexaIntelligence from '../components/DexaIntelligence'
import DexaUseCaseLibrary from '../components/DexaUseCaseLibrary'
import FeaturedSimulations from '../components/FeaturedSimulation'
import DexaClaim from '../components/DexaClaim'
import DexaReimbursement from '../components/DexaReimbursement'
import DexaJourney from '../DexaJourney'
import DexaImproves from '../components/DexaImproves'
import DexaClosingSection from '../components/DexaClosingSection'
import Footer from '../components/Footer'

const DexaUseCases = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <DexaUseCasesHeader/>
      <DexaAnswer/>
      <DexaIntelligence/>
      <DexaUseCaseLibrary/>
      <FeaturedSimulations/>
      <DexaClaim/>
      <DexaReimbursement/>
      <DexaJourney/>
      <DexaImproves/>
      <DexaClosingSection/>
      <Footer/>
    </div>
  )
}

export default DexaUseCases
