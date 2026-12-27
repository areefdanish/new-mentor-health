import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import ReimbursementRailsHeader from '../components/ReimbursementRailsHeader'
import ReimbursementProblemSolution from '../components/ReimbursementProblemSolution'
import ReimbursermentShiftSection from '../components/ReimbursermentShiftSection'
import ReimbursementWorkSection from '../components/ReimbursementWorkSection'
import ReimbrusementCoreSystemSection from '../components/ReimbrusementCoreSystemSection'
import ReimbursementOperationSection from '../components/ReimbursementOperationSection'
import ReimbursementBestFit from '../components/ReimbursementBestFit'
import ReimbusementClosingSection from '../components/ReimbusementClosingSection'
import Footer from '../components/Footer'

const ReimbursementRails = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <ReimbursementRailsHeader/>
      <ReimbursementProblemSolution/>
      <ReimbursermentShiftSection/>
      <ReimbursementWorkSection/>
      <ReimbrusementCoreSystemSection/>
      <ReimbursementOperationSection/>
      <ReimbursementBestFit/>
      <ReimbusementClosingSection/>
      <Footer/>
    </div>
  )
}

export default ReimbursementRails
