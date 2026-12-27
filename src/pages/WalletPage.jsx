import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import WalletPageHeader from '../components/WalletPageHeader'
import WalletPoolManagement from '../components/WalletPoolManagement'
import WalletWorksSection from '../components/WalletWorksSection'
import WalletStrategy from '../components/WalletStrategy'
import WalletBestFit from '../components/WalletBestFit'
import WalletClosingSection from '../components/WalletClosingSection'
import Footer from '../components/Footer'


const WalletPage = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <WalletPageHeader/>
      <WalletPoolManagement/>
      <WalletWorksSection/>
      <WalletStrategy/>
      <WalletBestFit/>
      <WalletClosingSection/>
      <Footer/>
    </div>
  )
}

export default WalletPage
