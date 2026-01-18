import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Calendar, CircleDashed, X, CheckCircle2, ChevronRight, Layers, FileText, Cpu, Globe, Lock, ShieldAlert } from 'lucide-react';
import { RoadmapItem } from '../types';
import { triggerHaptic } from '../utils/haptics';

interface RoadmapProps {
  isLaunched: boolean;
}

const phases: RoadmapItem[] = [
  {
    id: '0',
    date: 'Current',
    title: 'Frost Docs: v0.5.2',
    description: 'Zero-Latency Engine, Mechanical Audio, and Gemini 3.',
    extendedDescription: 'The current active build focuses on "Sonic Flow State". We have rewritten the core input loop for sub-2ms latency and integrated procedural audio synthesis for a mechanical keyboard feel. The Frost AI Core (Gemini 3) is now embedded.',
    features: ['Zero-Latency Input Loop', 'Mechanical Audio Synthesis', 'Frost AI Core (Gemini)', 'Local-First Privacy'],
    status: 'active'
  },
  {
    id: '1',
    date: 'Q1 2026',
    title: 'Frost Docs: Beta',
    description: 'The "Sync Thaw". Bringing multiplayer to the frozen core.',
    extendedDescription: 'This update introduces the "Frost Protocol" - our proprietary networking layer. We enable real-time collaboration between users without sacrificing end-to-end encryption. This is the hardest engineering challenge.',
    features: ['Real-time Collaboration', 'Conflict Resolution (CRDT)', 'User Presence Cursors', 'Secure Share Links'],
    status: 'upcoming'
  },
  {
    id: '2',
    date: 'Q2 2026',
    title: 'Frost Docs: 1.0',
    description: 'The Public Release. Plugin architecture and media support.',
    extendedDescription: 'The official launch. We open the "Icepick API" allowing developers to build plugins. Image and video embedding support is added, utilizing decentralized storage buckets.',
    features: ['Plugin System (Icepick)', 'Image/Video Embeds', 'Version History', 'PDF Export'],
    status: 'upcoming'
  },
  {
    id: '3',
    date: 'Late 2026',
    title: 'Frost Docs: Enterprise',
    description: 'Team management, SSO, and compliance locks.',
    extendedDescription: 'For organizations that need absolute control. We introduce "Deep Freeze" archiving for compliance, Audit Logs for security teams, and SSO integration.',
    features: ['SSO (SAML/OIDC)', 'Audit Logging', 'Deep Freeze Archiving', 'Custom Domains'],
    status: 'upcoming'
  }
];

// 3D Tilt Card Component
const TiltCard = ({ children, onClick, className, disabled }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
      const rect = event.currentTarget.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;
      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;
      x.set(xPct * 200);
      y.set(yPct * 200);
  }
  
  function handleMouseLeave() {
      x.set(0);
      y.set(0);
  }

  return (
      <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={onClick}
          whileHover={!disabled ? { scale: 1.02 } : {}}
          whileTap={!disabled ? { scale: 0.98 } : {}}
          className={`${className} relative overflow-hidden transition-colors duration-300`}
      >
          <div style={{ transform: "translateZ(20px)" }} className="relative z-10">
              {children}
          </div>
          
          {/* Holographic Gloss effect */}
          <motion.div 
             style={{ 
                 x: useTransform(x, [-100, 100], [-50, 50]), 
                 y: useTransform(y, [-100, 100], [-50, 50]),
                 opacity: useTransform(x, [-100, 100], [0, 0.4]) 
             }}
             className="absolute inset-[-50%] bg-gradient-to-tr from-transparent via-cyan-400/20 to-transparent pointer-events-none z-20 blur-xl"
          />
      </motion.div>
  )
}

export const Roadmap: React.FC<RoadmapProps> = ({ isLaunched }) => {
  const [selectedPhase, setSelectedPhase] = useState<RoadmapItem | null>(null);

  const getDisplayPhase = (phase: RoadmapItem): RoadmapItem => {
    if (isLaunched) return phase;

    return {
      ...phase,
      title: 'Encrypted Signal',
      description: 'Classified data. Awaiting launch sequence completion.',
      extendedDescription: 'This operational phase is currently encrypted by the Frost Protocol. Access will be granted automatically once the countdown timer reaches zero.',
      features: ['[LOCKED]', '[LOCKED]', '[LOCKED]', '[LOCKED]'],
      status: 'upcoming'
    };
  };

  const handlePhaseClick = (phase: RoadmapItem) => {
    triggerHaptic('medium');
    setSelectedPhase(phase);
  };

  const handleClose = () => {
    triggerHaptic('light');
    setSelectedPhase(null);
  };

  return (
    <section id="roadmap" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-cyan-950 border border-cyan-800 text-cyan-300 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            Development Cycle
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            The <span className="text-cyan-400">Upgrade</span> Path
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300"
          >
            {isLaunched ? "Iterating towards perfection. One version at a time." : "Future trajectory encrypted. Decrypting in progress..."}
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto perspective-[2000px]">
          {phases.map((phaseData, index) => {
            const phase = getDisplayPhase(phaseData);
            const isLocked = !isLaunched;
            const isActive = phase.status === 'active';

            return (
              <div key={phase.id} className="relative pl-8 md:pl-0">
                {/* Timeline Line (Mobile: Left, Desktop: Center) */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2 md:translate-x-0 hidden md:block"></div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-center justify-between mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Content Box with 3D Tilt */}
                  <div className="w-full md:w-[45%] mb-8 md:mb-0">
                    <TiltCard
                      disabled={false} // Allow tilt on all for effect
                      onClick={() => handlePhaseClick(phase)}
                      className={`p-6 rounded-xl border cursor-pointer group ${isLocked ? 'bg-red-950/10 border-red-500/20' : (isActive ? 'bg-cyan-950/30 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.1)]' : 'bg-slate-900/50 border-slate-800')}`}
                    >
                      
                      <div className="flex justify-between items-start mb-3">
                          <span className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${isLocked ? 'bg-red-900/20 text-red-400 border border-red-500/20' : (isActive ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30' : 'bg-slate-800 text-slate-300')}`}>
                          <Calendar className="w-3 h-3" />
                          {phase.date}
                          </span>
                          {isLocked ? (
                            <Lock className="w-5 h-5 text-red-500/50" />
                          ) : (
                            <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                          )}
                      </div>
                      
                      <h3 className={`text-2xl font-bold mb-2 flex items-center gap-2 ${isLocked ? 'text-red-200/70 font-mono tracking-widest' : (isActive ? 'text-white' : 'text-slate-200')}`}>
                        {phase.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${isLocked ? 'text-red-400/40 font-mono' : 'text-slate-400'}`}>
                        {phase.description}
                      </p>
                    </TiltCard>
                  </div>

                  {/* Center Icon */}
                  <div className={`absolute left-0 md:left-1/2 -translate-x-1/2 md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-4 z-10 ${isLocked ? 'bg-slate-950 border-red-900/30' : (isActive ? 'bg-cyan-500 border-cyan-900 shadow-[0_0_20px_#22d3ee]' : 'bg-slate-950 border-slate-800')}`}>
                     {isLocked ? <ShieldAlert className="w-5 h-5 text-red-900" /> : (
                      index === 0 ? <Cpu className="w-5 h-5 text-white animate-pulse" /> : 
                      index === 1 ? <Globe className="w-5 h-5 text-slate-500" /> :
                      index === 2 ? <Layers className="w-5 h-5 text-slate-500" /> :
                      <Lock className="w-5 h-5 text-slate-600" />
                     )}
                  </div>

                  {/* Spacer for alternate side */}
                  <div className="w-full md:w-[45%]"></div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPhase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0f172a] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative"
            >
               {/* Modal Header */}
               <div className="relative p-8 pb-6 border-b border-slate-800">
                  <div className="absolute top-0 right-0 p-4">
                    <button 
                        onClick={handleClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className={`inline-flex items-center gap-2 px-3 py-1 ${!isLaunched ? 'bg-red-950/50 border-red-500/20 text-red-300' : 'bg-cyan-950/50 border-cyan-500/20 text-cyan-300'} border rounded-full text-xs font-bold uppercase tracking-wider mb-4`}>
                     <Calendar className="w-3 h-3" />
                     {selectedPhase.date}
                  </div>
                  <h3 className={`text-3xl font-display font-bold ${!isLaunched ? 'text-red-100 font-mono tracking-widest' : 'text-white'} mb-2`}>{selectedPhase.title}</h3>
               </div>

               {/* Modal Body */}
               <div className="p-8 pt-6">
                  <p className="text-slate-300 leading-relaxed mb-8">
                      {selectedPhase.extendedDescription || selectedPhase.description}
                  </p>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Release Features
                    </h4>
                    <div className="grid gap-3">
                        {selectedPhase.features?.map((feature, idx) => (
                            <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg ${!isLaunched ? 'bg-red-950/10 border border-red-900/20' : 'bg-slate-900 border border-slate-800'}`}>
                                {!isLaunched ? <Lock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> : <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />}
                                <span className={`text-sm ${!isLaunched ? 'text-red-300 font-mono' : 'text-slate-200'}`}>{feature}</span>
                            </div>
                        ))}
                    </div>
                  </div>
               </div>

               {/* Modal Footer */}
               <div className="p-6 bg-slate-900 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-mono">
                    STATUS: {isLaunched ? (selectedPhase.id === '0' ? 'v0.5.2-alpha' : 'PENDING') : 'ENCRYPTED'}
                  </span>
                  <button 
                    onClick={handleClose}
                    className="text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Dismiss
                  </button>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};