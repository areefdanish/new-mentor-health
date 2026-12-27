import React from 'react'
import Navbar from '../components/Navbar'
import Hero3D from '../components/Hero3D'
import ResourcesPageHeader from './ResourcesPageHeader'
import ResourceArticleSection from '../components/ResourceArticleSection'
import Footer from '../components/Footer'

const Resources = () => {
  return (
    <div>
      <Navbar/>
      <Hero3D/>
      <ResourcesPageHeader/>
      <ResourceArticleSection/>
      <Footer/>
    </div>
  )
}

export default Resources
