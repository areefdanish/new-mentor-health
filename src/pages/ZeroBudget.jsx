import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import ZeroBudgetHeader from '../components/ZeroBudgetHeader'
import ZeroBudgetMeans from '../components/ZeroBudgetMeans'
import ZeroBudgetShiftSection from '../components/ZeroBudgetShiftSection'
import ZeroBudgetWorks from '../components/ZeroBudgetWorks'
import ZeroBudgetCoreSystem from '../components/ZeroBudgetCoreSystem'
import ZeroBudgetControl from '../components/ZeroBudgetControl'
import ZeroBudgetBestFit from '../components/ZeroBudgetBestFit'
import ZeroBudgetStrategy from '../components/ZeroBudgetStrategy'
import ZeroBudgetClosing from '../components/ZeroBudgetClosing'
import Footer from '../components/Footer'

const ZeroBudget = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <ZeroBudgetHeader/>
      <ZeroBudgetMeans/>
      <ZeroBudgetShiftSection/>
      <ZeroBudgetWorks/>
      <ZeroBudgetCoreSystem/>
      <ZeroBudgetControl/>
      <ZeroBudgetBestFit/>
      <ZeroBudgetStrategy/>
      <ZeroBudgetClosing/>
      <Footer/>
    </div>
  )
}

export default ZeroBudget
