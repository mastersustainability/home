import React from 'react';
import Hero from '../components/Hero';
import CinematicStory from '../components/CinematicStory';
import CrisisSimulation from '../components/CrisisSimulation';
import IntelligenceHub from '../components/IntelligenceHub';
import Constellation from '../components/Constellation';
import AnalyticsDashboard from '../components/AnalyticsDashboard';

const Home = () => {
  return (
    <main>
      <Hero />
      <CrisisSimulation />
      <IntelligenceHub />
      <CinematicStory />
      <Constellation />
      <AnalyticsDashboard />
    </main>
  );
};

export default Home;
