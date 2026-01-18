import React, { useState, useEffect } from 'react';
import { Rocket, Zap, Radio, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnnouncementBannerProps {
  onLaunch: () => void;
}

export const AnnouncementBanner: React.FC<AnnouncementBannerProps> = ({ onLaunch }) => {
  const [hintIndex, setHintIndex] = useState(0);

  // Live status updates
  const hints = [
    "STATUS: FROST DOCS IS LIVE", 
    "VERSION: ALPHA 0.5.2 AVAILABLE",
    "SYSTEM: ENCRYPTION ACTIVE",
    "WELCOME TO THE COLD",
  ];

  useEffect(() => {
    // Ensure parent knows we are launched
    onLaunch();
    
    const hintInterval = setInterval(() => {
      setHintIndex((prev) => (prev + 1) % hints.length);
    }, 3500);

    return () => {
      clearInterval(hintInterval);
    };
  }, [onLaunch]);

  return (
    <div className="relative bg-[#020617] border-b border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.2)] z-50 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/60 via-blue-900/60 to-slate-900/60 animate-pulse"></div>
        
        {/* Moving highlight line */}
        <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] animate-pulse"></div>

        <div className="container mx-auto px-4 py-3 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Event Signal */}
            <div className="flex items-center gap-6 w-full md:w-auto justify-center md:justify-start">
               {/* Live Badge */}
               <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/50 rounded-full px-4 py-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(34,211,238,0.15)] group hover:scale-105 transition-transform">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                  </span>
                  <span className="text-xs uppercase tracking-widest text-green-400 font-bold">
                    System Online
                  </span>
               </div>

               {/* Hint Display */}
               <div className="flex flex-col">
                  <div className="h-6 overflow-hidden relative w-64 md:w-80 flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.div 
                        key={hintIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="absolute top-0 left-0 w-full flex items-center gap-2"
                      >
                        <Radio className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span className="text-sm text-cyan-50 font-mono font-medium tracking-wide drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] truncate">
                          {hints[hintIndex]}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>
               </div>
            </div>

            {/* Launch Action */}
            <div className="flex items-center gap-4">
                <a href="#product" className="hidden md:flex items-center gap-2 text-xs font-bold text-white hover:text-cyan-400 transition-colors uppercase tracking-widest">
                    <Globe className="w-3 h-3" />
                    Global Access: Unlocked
                </a>
            </div>

          </div>
        </div>
      </div>
  );
};