import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import AboutHubsSection from '../components/AboutHubsSection';
import AboutFounderSection from '../components/AboutFounderSection';
import AboutWhoWeAre from '../components/AboutWhoWeAre';
import AboutFiveLayers from '../components/AboutFiveLayers';
import AboutWhyInfrastructure from '../components/AboutWhyInfrastructure';
import AboutOperatingModel from '../components/AboutOperatingModel';
import AboutGlobalPresence from '../components/AboutGlobalPresence';
import AboutOperationalChapters from '../components/AboutOperationalChapters';
import AboutBackbonesSection from '../components/AboutBackbonesSection';
import AboutPhilosophyAndBelief from '../components/AboutPhilosophyAndBelief';
import AboutValuesSection from '../components/AboutValuesSection';
import AboutOperatorsAndDiff from '../components/AboutOperatorsAndDiff';
import AboutFutureAndClosing from '../components/AboutFutureAndClosing';
import Hero3D from '../components/Hero3D';
import AboutHeader from '../components/AboutHeader';

const About = () => {
  return (
    <div>
      <Navbar />
      <Hero3D/>
      <AboutHeader/>
      <AboutHubsSection />
      <AboutFounderSection />
      <AboutWhoWeAre />
      <AboutFiveLayers />
      <AboutWhyInfrastructure />
      <AboutOperatingModel />
      <AboutGlobalPresence />
      <AboutOperationalChapters />
      <AboutBackbonesSection />
      <AboutPhilosophyAndBelief />
      <AboutValuesSection />
      <AboutOperatorsAndDiff />
      <AboutFutureAndClosing />
      <Footer />
    </div>
  );
};

export default About;
