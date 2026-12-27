import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import ProblemPageHeader from '../components/ProblemPageHeader'
import ProblemPageReality from '../components/ProblemPageReality'
import HumanStoriesSection from '../components/HumanStoriesSection'
import ProblemPageDifference from '../components/ProblemPageDifference'
import PorblemPageSixRails from '../components/PorblemPageSixRails'
import ProblemPageChangesSection from '../components/ProblemPageChangesSection'
import ProblemImpactSection from '../components/ProblemImpactSection'
import ProblemPageClosingSeciton from '../components/ProblemPageClosingSeciton'
import Footer from '../components/Footer'

const ProblemPage = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <ProblemPageHeader/>
      <ProblemPageReality/>
      <HumanStoriesSection/>
      <ProblemPageDifference/>
      <PorblemPageSixRails/>
      <ProblemPageChangesSection/>
      <ProblemImpactSection/>
      <ProblemPageClosingSeciton/>
      <Footer/>
    </div>
  )
}

export default ProblemPage
