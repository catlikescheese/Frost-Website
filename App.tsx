import React, { useState } from 'react';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TeamPolaroids } from './components/TeamPolaroids';
import { About } from './components/About';
import { Roadmap } from './components/Roadmap';
import { FrostSurface } from './components/FrostSurface';
import { SearchPrototype } from './components/SearchPrototype';
import { IdeaLab } from './components/IdeaLab';
import { DevLogs } from './components/DevLogs';
import { FrostDocsShowcase } from './components/FrostDocsShowcase';
import { FrostCursor } from './components/FrostCursor';
import { ScrollToTop } from './components/ScrollToTop';
import { WaitlistModal } from './components/WaitlistModal';
import { Changelog } from './components/Changelog';
import { PerformanceComparison } from './components/PerformanceComparison';

function App() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  // Default to true now that countdown is over
  const [isLaunched, setIsLaunched] = useState(true);

  const handleLaunch = () => {
    setIsLaunched(true);
  };

  return (
    <main className="bg-slate-950 min-h-screen text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-100 flex flex-col font-sans overflow-x-hidden">
      <FrostCursor />
      
      <AnnouncementBanner onLaunch={handleLaunch} />
      <Header onJoinWaitlist={() => setIsWaitlistOpen(true)} />
      
      {/* Scroll Sections */}
      <div id="home">
        <Hero onJoinWaitlist={() => setIsWaitlistOpen(true)} />
      </div>
      
      <div className="relative z-20">
        <TeamPolaroids />
      </div>
      
      <div id="vision" className="relative z-10">
        <About />
      </div>

      <div id="product" className="relative z-10">
         <FrostDocsShowcase isLaunched={isLaunched} />
      </div>
      
      <PerformanceComparison />
      <Changelog />
      
      <div id="roadmap">
        <Roadmap isLaunched={isLaunched} />
      </div>
      
      {/* Labs Section Group with angled background */}
      <div id="labs" className="relative py-12">
          {/* Angled background separator */}
          <div className="absolute inset-0 bg-[#060b19] -skew-y-2 transform origin-top-left scale-110 -z-10 border-t border-slate-900"></div>
          
          <FrostSurface />
          <SearchPrototype />
          <IdeaLab />
      </div>
      
      <div id="devlogs">
        <DevLogs />
      </div>

      <ScrollToTop />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      
      <footer className="py-12 border-t border-slate-900 bg-[#020617] text-center relative z-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
            <span className="font-display font-bold text-xl text-white tracking-widest">FROST</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Frost Team. Built in the cold.
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            <a href="#" className="text-slate-600 hover:text-cyan-400 transition-colors text-sm">Twitter</a>
            <a href="#" className="text-slate-600 hover:text-cyan-400 transition-colors text-sm">Discord</a>
            <a href="mailto:contact@frost.com" className="text-slate-600 hover:text-cyan-400 transition-colors text-sm">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;