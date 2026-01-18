import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FileText, Sparkles, ArrowRight, Zap, CloudOff, ShieldCheck, Keyboard, Coffee, Layers, Brain, Music, Eye, Database, Cloud } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

interface FrostDocsShowcaseProps {
    isLaunched: boolean;
}

export const FrostDocsShowcase: React.FC<FrostDocsShowcaseProps> = ({ isLaunched }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Dramatic Scroll Transforms
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.4], [50, 0]);
  
  const springScale = useSpring(scale, { stiffness: 100, damping: 30 });

  return (
    <section ref={containerRef} id="product" className="relative min-h-[160vh] py-32 overflow-hidden bg-black">
      {/* Cinematic Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#082f49_0%,#020617_60%)] z-0"></div>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_50px_#22d3ee] z-10"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* HEADER */}
        <motion.div 
          style={{ opacity, y }}
          className="text-center mb-16 relative"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.2)] bg-cyan-950/50 border-cyan-500/30">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-200 text-xs font-bold tracking-[0.2em] uppercase">Project Frost • v0.5.2</span>
          </div>

          <h2 className="text-5xl md:text-8xl font-display font-black text-white tracking-tighter mb-6 relative z-10 drop-shadow-2xl">
            FROST <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-blue-600">DOCS</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            <span className="text-cyan-400 font-normal">Native Performance.</span> <span className="text-slate-500">|</span> <span className="text-white font-normal">Zero Latency.</span>
          </p>
        </motion.div>

        {/* 3D EDITOR MOCKUP */}
        <motion.div 
          style={{ 
            scale: springScale, 
            opacity
          }}
          className="relative w-full max-w-6xl group mb-32"
        >
          <div className="relative bg-[#050b14]/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.8)] ring-1 ring-cyan-500/20 transform-gpu transition-all duration-500">
            
            {/* Top Bar */}
            <div className="h-10 bg-[#020617] border-b border-white/5 flex items-center px-4 justify-between">
              <div className="flex gap-2 opacity-50">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex items-center gap-3 bg-black/40 px-3 py-1 rounded-md border border-white/5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] font-mono text-slate-400 tracking-wider">
                    LOCAL_CORE_ACTIVE
                </span>
              </div>
              <div className="w-16"></div> 
            </div>

            {/* EDITOR INTERFACE */}
            <div className="flex h-[500px] md:h-[600px] w-full">
                {/* Sidebar */}
                <div className="w-16 md:w-64 bg-[#020617]/50 border-r border-white/5 p-4 flex flex-col gap-4">
                    <div className="hidden md:flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest opacity-50 mb-2">Workspace</div>
                    {[
                      { name: 'Manifesto.md', active: true },
                      { name: 'Q1_Roadmap.frost', active: false },
                      { name: 'Architecture_v2.rs', active: false }
                    ].map((item, i) => (
                        <div key={i} className={`h-8 rounded flex items-center px-3 gap-3 ${item.active ? 'bg-cyan-900/20 border border-cyan-500/20 text-cyan-100' : 'text-slate-500 hover:bg-white/5'}`}>
                            <FileText className="w-4 h-4" />
                            <span className="hidden md:block text-sm font-mono">{item.name}</span>
                        </div>
                    ))}
                    
                    <div className="mt-auto pt-4 border-t border-white/5">
                        <div className="h-8 rounded flex items-center px-3 gap-3 text-cyan-400 hover:bg-cyan-900/10 cursor-pointer">
                            <Cloud className="w-4 h-4" />
                            <span className="hidden md:block text-sm font-mono font-bold">Frost Cloud</span>
                        </div>
                    </div>
                </div>

                {/* Editor Canvas */}
                <div className="flex-1 p-8 md:p-12 font-mono relative overflow-hidden bg-[#0a0f1e]">
                    <div className="max-w-3xl space-y-6">
                        <h1 className="text-4xl font-bold text-white mb-8">The End of "Loading..."</h1>

                        <div className="space-y-4 text-base text-slate-300 leading-loose">
                          <p>
                             <span className="text-cyan-500 mr-2">1</span>
                             Legacy editors were built for printers. Frost is built for screens.
                          </p>
                          <p>
                             <span className="text-cyan-500 mr-2">2</span>
                             We stripped away the ribbon menus, the inch margins, and the tracking scripts.
                          </p>
                          <p>
                             <span className="text-cyan-500 mr-2">3</span>
                             What's left is pure signal. A Rust-based CRDT engine that runs locally on your machine.
                          </p>
                          <p>
                             <span className="text-cyan-500 mr-2">4</span>
                             <span className="bg-cyan-500/20 text-cyan-200 px-1 rounded">No spinners.</span> 
                             <span className="bg-cyan-500/20 text-cyan-200 px-1 rounded ml-2">No latency.</span>
                             <span className="bg-cyan-500/20 text-cyan-200 px-1 rounded ml-2">Just flow.</span>
                          </p>
                        </div>
                        
                        {/* Cursor Animation */}
                        <motion.div 
                            className="inline-block w-2.5 h-5 bg-cyan-400 align-middle ml-1"
                            animate={{ opacity: [1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                        />
                    </div>
                </div>
            </div>
          </div>
          
          {/* Reflection Effect */}
          <div className="absolute -bottom-20 left-0 right-0 h-20 bg-gradient-to-b from-cyan-500/10 to-transparent blur-xl transform scale-y-[-1] opacity-30"></div>
        </motion.div>

        {/* DETAILED FEATURE PILLARS */}
        <div className="max-w-6xl mx-auto w-full">
            <div className="text-center mb-16">
               <h3 className="text-3xl font-display font-bold text-white mb-4">Core Architecture</h3>
               <p className="text-slate-400">Version 0.5.2 introduces four new pillars of stability.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Pillar 1: Intelligence */}
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-[#0b1221] p-8 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all group overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 p-32 bg-purple-500/5 rounded-full blur-[60px] pointer-events-none"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-purple-900/20 rounded-xl flex items-center justify-center mb-6 border border-purple-500/20 group-hover:scale-110 transition-transform">
                            <Brain className="w-6 h-6 text-purple-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                           Intelligence Embedded
                           <span className="text-[10px] bg-purple-500/20 text-purple-200 px-2 py-0.5 rounded border border-purple-500/30">GEMINI 3</span>
                        </h4>
                        <p className="text-slate-400 leading-relaxed text-sm mb-4">
                            Frost isn't just a text box; it's an AI partner. The assistant is aware of your entire document context, allowing for coherent continuations, summarizations, and stylistic polishes that actually match your tone.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-purple-300/50">
                           <Zap className="w-3 h-3" />
                           <span>CONTEXT_AWARE_COMPLETION</span>
                        </div>
                    </div>
                </motion.div>

                {/* Pillar 2: Sonic Flow */}
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-[#0b1221] p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all group overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 p-32 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none"></div>
                    <div className="relative z-10">
                         <div className="w-12 h-12 bg-cyan-900/20 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                            <Music className="w-6 h-6 text-cyan-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Sonic Flow State</h4>
                        <p className="text-slate-400 leading-relaxed text-sm mb-4">
                            Visuals aren't enough for deep work. Frost utilizes the Web Audio API to generate procedural ambient noise (Wind, Rain) and mechanical keystroke sounds to drown out the world and lock you into the zone.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-cyan-300/50">
                           <Zap className="w-3 h-3" />
                           <span>PROCEDURAL_AUDIO_SYNTH</span>
                        </div>
                    </div>
                </motion.div>

                 {/* Pillar 3: Local-First */}
                 <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-[#0b1221] p-8 rounded-2xl border border-white/5 hover:border-green-500/30 transition-all group overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 p-32 bg-green-500/5 rounded-full blur-[60px] pointer-events-none"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-green-900/20 rounded-xl flex items-center justify-center mb-6 border border-green-500/20 group-hover:scale-110 transition-transform">
                            <Database className="w-6 h-6 text-green-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Local-First Architecture</h4>
                        <p className="text-slate-400 leading-relaxed text-sm mb-4">
                            Privacy by Default. Your words are yours. Frost operates entirely client-side using IndexedDB for storage. There are no tracking pixels, no cloud sync (unless you use Frost Cloud), and full offline capability.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-green-300/50">
                           <ShieldCheck className="w-3 h-3" />
                           <span>INDEXED_DB_ENCRYPTED</span>
                        </div>
                    </div>
                </motion.div>

                {/* Pillar 4: Visual Fidelity */}
                 <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-[#0b1221] p-8 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all group overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 p-32 bg-amber-500/5 rounded-full blur-[60px] pointer-events-none"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-amber-900/20 rounded-xl flex items-center justify-center mb-6 border border-amber-500/20 group-hover:scale-110 transition-transform">
                            <Eye className="w-6 h-6 text-amber-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Visual Fidelity</h4>
                        <p className="text-slate-400 leading-relaxed text-sm mb-4">
                            A beautiful tool inspires beautiful work. Frost features a high-performance UI with glassmorphism, micro-interactions, and fluid animations that respect your system resources via Turbo Mode.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-amber-300/50">
                           <Zap className="w-3 h-3" />
                           <span>60FPS_MOTION_ENGINE</span>
                        </div>
                    </div>
                </motion.div>

            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-24 text-center"
            >
                <a 
                href="https://ai.studio/apps/drive/1AYAXXXs4M_H1S04e69cPGsjev3Uy5-Xf?fullscreenApplet=true"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerHaptic('heavy')}
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold uppercase tracking-widest transition-all rounded-lg shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)]"
                >
                    <Coffee className="w-5 h-5" />
                    Launch Editor
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <p className="mt-4 text-slate-500 text-sm">v0.5.2 Stable • No Installation Required</p>
            </motion.div>
        </div>

      </div>
    </section>
  );
};