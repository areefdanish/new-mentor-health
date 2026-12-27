import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import NetworkHeader from '../components/NetworkHeader'
import NetworkSection from '../components/NetworkSection'
import NetworkRegionSection from '../components/NetworkRegionSection'
import NetworkRealTimeSection from '../components/NetworkRealTime'
import NetworkClosingSection from '../components/NetworkClosingSection'
import Footer from '../components/Footer'

const OurNetwork = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <NetworkHeader/>
      <NetworkSection/>
      <NetworkRegionSection/>
      <NetworkRealTimeSection/>
      <NetworkClosingSection/>
      <Footer/>
    </div>
  )
}

export default OurNetwork
