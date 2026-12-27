import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import HealthCreditHeader from '../components/HealthCreditHeader'
import HealthCreditProblem from '../components/HealthCreditProblem'
import HealthCreditShift from '../components/HealthCreditShift'
import HealthCreditWork from '../components/HealthCreditWork'
import HealthCreditCoreSystem from '../components/HealthCreditCoreSystem'
import HealthCreditEmployee from '../components/HealthCreditEmployee'
import HealthCreditBestFit from '../components/HealthCreditBestFit'
import HealthCreditStrategy from '../components/HealthCreditStrategy'
import HealthCreditClosingSection from '../components/HealthCreditClosingSection'
import Footer from '../components/Footer'

const HealthCredit = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <HealthCreditHeader/>
      <HealthCreditProblem/>
      <HealthCreditShift/>
      <HealthCreditWork/>
      <HealthCreditCoreSystem/>
      <HealthCreditEmployee/>
      <HealthCreditBestFit/>
      <HealthCreditStrategy/>
      <HealthCreditClosingSection/>
      <Footer/>
    </div>
  )
}

export default HealthCredit
