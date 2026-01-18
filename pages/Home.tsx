import React from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { TeamPolaroids } from '../components/TeamPolaroids';
import { Roadmap } from '../components/Roadmap';
import { DevLogs } from '../components/DevLogs';

interface HomeProps {
  onJoinWaitlist: () => void;
  isLaunched: boolean;
}

export const Home: React.FC<HomeProps> = ({ onJoinWaitlist, isLaunched }) => {
  return (
    <>
      <Hero onJoinWaitlist={onJoinWaitlist} />
      <TeamPolaroids />
      <About />
      <Roadmap isLaunched={isLaunched} />
      <DevLogs />
    </>
  );
};