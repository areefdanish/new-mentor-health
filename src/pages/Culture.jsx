import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import CultureHeader from '../components/CultureHeader'
import CultureSystemSection from '../components/CultureSystemSection'
import CultreThreePillarr from '../components/CultreThreePillarr'
import CultureHumanSection from '../components/CultureHumanSection'
import CultureDailyWork from '../components/CultureDailyWork'
import CultureStandards from '../components/CultureStandards'
import EmployeeGrowthSection from '../components/EmployeeGrowthSection'
import CultureClient from '../components/CultureClient'
import CultureDifferent from '../components/CultureDifferent'
import LeadershipCommitment from '../components/LeadershipCommitment'
import CultureMentor from '../components/CultureMentor'
import CultureClosingSection from '../components/CultureClosingSection'
import Footer from '../components/Footer'

const Culture = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <CultureHeader/>
      <CultureSystemSection/>
      <CultreThreePillarr/>
      <CultureHumanSection/>
      <CultureDailyWork/>
      <CultureStandards/>
      <EmployeeGrowthSection/>
      <CultureClient/>
      <CultureDifferent/>
      <LeadershipCommitment/>
      <CultureMentor/>
      <CultureClosingSection/>
      <Footer/>
    </div>
  )
}

export default Culture
