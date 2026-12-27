import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import InsuranceCalculatorHeader from '../components/InsuranceCalculatorHeader'
import InsuranceCalculatorWorks from '../components/InsuranceCalculatorWorks'
import InsuranceCalculatorTemplate from '../components/InsuranceCalculatorTemplate'
import Footer from '../components/Footer'

const InsuranceCalculator = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <InsuranceCalculatorHeader/>
      <InsuranceCalculatorWorks/>
      <InsuranceCalculatorTemplate/>
      <Footer/>
    </div>
  )
}

export default InsuranceCalculator
