import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import WellnessCareHeader from '../components/WellnessCareHeader'
import WellnessCareProblem from '../components/WellnessCareProblem'
import WellnessCareShift from '../components/WellnessCareShift'
import WellnessCareInclude from '../components/WElnessCareInclude'
import WellnessCareWroks from '../components/WellnessCareWroks'
import WellnessCareCoreSystem from '../components/WellnessCareCoreSystem'
import WellnessCareMatters from '../components/WellnessCareMatters'
import WellnessCareBestFit from '../components/WellnessCareBestFit'
import WellnessCareStrategy from '../components/WellnessCareStrategy'
import WellnessCareClosingSEction from './WellnessCareClosingSEction'
import Footer from '../components/Footer'

const WellnessCare = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <WellnessCareHeader/>
      <WellnessCareProblem/>
      <WellnessCareShift/>
      <WellnessCareInclude/>
      <WellnessCareWroks/>
      <WellnessCareCoreSystem/>
      <WellnessCareMatters/>
      <WellnessCareBestFit/>
      <WellnessCareStrategy/>
      <WellnessCareClosingSEction/>
      <Footer/>
      
    </div>
  )
}

export default WellnessCare
