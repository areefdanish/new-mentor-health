import React, { useEffect } from 'react';
import { initHomeAnimations } from '../utils/Animation3d'; 
import ShiftSection from '../components/ShiftSection';
import SolutionSection from '../components/SolutionSection';
import ModelBuilderSection from '../components/ModelBuilderSection';
import SixRailsSection from '../components/TheSixRails';
import DexaSection from '../components/DexaSection';
import NetworkSection from '../components/NetworkSection';
import DataEngineSection from '../components/DataEngineSection';
import BusinessImpactSection from '../components/BuisinessImpactSection';
import TeamsAndLeadershipSection from '../components/TeamsAndLeadershipSection';
import ClosingSection from '../components/ClosingSection';
import Hero3D from '../components/Hero3D';
import PageHeader from '../components/PageHeader';
import StoryBoxes from '../components/StoryBoxes';
import Footer from '../components/Footer';

export default function Home() {
  useEffect(() => {
    const cleanup = initHomeAnimations();
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <>
      <canvas id="gl"></canvas>
      <Hero3D/>
      <PageHeader/>
      <StoryBoxes/>
      <ShiftSection/>
      <SolutionSection/>
      <ModelBuilderSection/>
      <SixRailsSection/>
      <DexaSection/>
      <NetworkSection/>
      <DataEngineSection/>
      <BusinessImpactSection/>
      <TeamsAndLeadershipSection/>
      <ClosingSection/>
      <Footer/>
    </>
  );
}
