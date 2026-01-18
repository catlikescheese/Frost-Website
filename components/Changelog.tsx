import React from 'react';
import { motion } from 'framer-motion';
import { GitCommit, Tag, Check, Bug, Zap, Speaker, Shield, Cloud } from 'lucide-react';

export const Changelog: React.FC = () => {
  return (
    <section className="py-20 bg-[#020617] border-t border-slate-900">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center gap-3 mb-10">
          <GitCommit className="w-6 h-6 text-cyan-500" />
          <h2 className="text-2xl font-display font-bold text-white">Latest Changes</h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#050b14] rounded-xl border border-slate-800 p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Version Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-slate-800 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-3xl font-bold text-white">v0.5.2</h3>
                <span className="px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 text-xs font-bold border border-cyan-500/20 uppercase">
                  Latest Stable
                </span>
              </div>
              <p className="text-slate-400 text-sm">Released January 18, 2026</p>
            </div>
            <div className="text-right">
                <span className="text-xs text-slate-500 font-mono">SHA: 9b2x44f</span>
            </div>
          </div>

          {/* MAJOR FEATURE: ZERO LATENCY */}
          <div className="mb-10 bg-gradient-to-r from-cyan-950/30 to-slate-900 border border-cyan-500/20 p-6 rounded-lg">
             <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white font-bold text-lg">Zero-Latency Input Loop</h4>
             </div>
             <p className="text-slate-300 leading-relaxed text-sm">
                We've rewritten the core editor engine. By bypassing React's virtual DOM for direct input events, we've achieved <strong>sub-2ms latency</strong>, making Frost the fastest web-based editor in existence.
             </p>
          </div>

          {/* Feature Drops Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">
             <div>
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Tag className="w-4 h-4 text-cyan-400" />
                   Feature Drops
                </h4>
                <ul className="space-y-4">
                   <li className="flex items-start gap-3">
                      <Speaker className="w-4 h-4 text-cyan-500 mt-1 shrink-0" />
                      <span className="text-slate-300 text-sm leading-relaxed">
                         <strong>Mechanical Audio:</strong> Procedural typing sounds generated in real-time. Experience the tactile feel of a mechanical keyboard.
                      </span>
                   </li>
                   <li className="flex items-start gap-3">
                      <Zap className="w-4 h-4 text-purple-500 mt-1 shrink-0" />
                      <span className="text-slate-300 text-sm leading-relaxed">
                         <strong>Frost AI Core:</strong> Embedded writing assistant powered by Gemini 3. Context-aware completions and grammar correction.
                      </span>
                   </li>
                   <li className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                      <span className="text-slate-300 text-sm leading-relaxed">
                         <strong>Local-First Privacy:</strong> Documents are stored in IndexedDB. Your data never leaves your browser unless you export.
                      </span>
                   </li>
                   <li className="flex items-start gap-3">
                      <Cloud className="w-4 h-4 text-blue-500 mt-1 shrink-0" />
                      <span className="text-slate-300 text-sm leading-relaxed">
                         <strong>Frost Cloud Link:</strong> Seamless navigation to the main Frost Cloud app directly from the sidebar.
                      </span>
                   </li>
                </ul>
             </div>

             <div>
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Bug className="w-4 h-4 text-amber-400" />
                   Improvements
                </h4>
                <ul className="space-y-4">
                   <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></div>
                      <span className="text-slate-400 text-sm leading-relaxed">
                         <strong>Easter Egg Optimization:</strong> Reduced main thread blocking during keyword detection.
                      </span>
                   </li>
                   <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></div>
                      <span className="text-slate-400 text-sm leading-relaxed">
                         <strong>Deep Focus:</strong> Added typewriter scrolling to keep caret vertically centered.
                      </span>
                   </li>
                </ul>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};