import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Users, Hammer } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

interface HeroProps {
  onJoinWaitlist: () => void;
}

// Magnetic Button Wrapper
const MagneticButton = ({ children, onClick, className }: any) => {
    const ref = useRef<HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        x.set(middleX * 0.3); // Magnet strength
        y.set(middleY * 0.3);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            className={className}
        >
            {children}
        </motion.button>
    );
};

export const Hero: React.FC<HeroProps> = ({ onJoinWaitlist }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Hype Counter State
  const [waitlistCount, setWaitlistCount] = useState(1842);

  useEffect(() => {
    // Simulate live waitlist updates
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setWaitlistCount(prev => prev + 1);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Generate Snowflakes
  const snowflakes = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100, // Random horizontal position
    delay: Math.random() * 20, // Random delay
    duration: 15 + Math.random() * 20, // Slow falling duration (15-35s)
    size: 2 + Math.random() * 3, // Random size
    opacity: 0.2 + Math.random() * 0.4 // Random opacity
  }));

  const scrollToVision = () => {
    triggerHaptic('light');
    document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden py-20">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-deep-frost z-0"></div>
      
      {/* Falling Snowflakes Animation */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {snowflakes.map(flake => (
          <motion.div
            key={flake.id}
            className="absolute bg-white rounded-full blur-[1px]"
            style={{
              left: `${flake.x}%`,
              width: flake.size,
              height: flake.size,
              top: -20
            }}
            initial={{ y: -20, opacity: 0 }}
            animate={{
              y: '120vh',
              x: [0, (Math.random() - 0.5) * 50], // Drift effect
              opacity: [0, flake.opacity, 0],
              rotate: 360
            }}
            transition={{
              duration: flake.duration,
              repeat: Infinity,
              delay: flake.delay,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Animated Ice Crystals (Background Blobs) */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 right-[10%] w-72 h-72 bg-cyan-500/10 rounded-full blur-[80px] z-0" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-20 left-[10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] z-0" 
      />

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/50 border border-cyan-500/30 mb-8 backdrop-blur-sm"
        >
          <Hammer className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-200 text-sm font-medium tracking-wide uppercase">Under Construction</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-9xl font-display font-bold text-white mb-6 tracking-tight leading-tight"
        >
          We Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-400 to-blue-500 animate-pulse relative inline-block">
            Building
            <span className="absolute inset-0 bg-cyan-400 opacity-20 blur-lg animate-pulse"></span>
          </span><br />
          In The Cold.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-slate-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed px-4"
        >
          We are Arian, Abdullah, and Ian. No venture capital. No bloated teams. 
          Just three engineers carving out the future of reliability, one line of code at a time.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full px-6">
            <MagneticButton 
              onClick={() => { triggerHaptic('medium'); onJoinWaitlist(); }}
              className="group relative px-10 py-5 bg-white text-slate-900 font-bold rounded-xl hover:bg-cyan-50 transition-all w-full sm:w-auto shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                 Join the Inner Circle
                 <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-200 to-transparent opacity-0 group-hover:opacity-30 transition-opacity"></div>
            </MagneticButton>
            
            <button 
              onClick={scrollToVision}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium rounded-lg hover:bg-white/5 hover:border-white/40 transition-all w-full sm:w-auto"
            >
              See What We're Making
            </button>
          </div>

          {/* Hype Counter */}
          <div className="flex items-center gap-3 text-sm text-cyan-400/80 bg-black/40 px-6 py-3 rounded-full border border-white/10 backdrop-blur-md">
             <div className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
             </div>
             <span className="flex items-center gap-1 font-mono">
               <Users className="w-3 h-3" />
               <span className="font-bold text-cyan-100">{waitlistCount.toLocaleString()}</span> believers
             </span>
          </div>
        </motion.div>
      </div>

      {/* Ice Overlay Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay pointer-events-none z-10"></div>
      
      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs tracking-widest text-slate-400 uppercase">Scroll to Explore</span>
        <ArrowDown className="w-5 h-5 text-slate-400" />
      </motion.div>
    </section>
  );
};