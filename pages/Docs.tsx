import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Clock } from 'lucide-react';
import { FrostDocsShowcase } from '../components/FrostDocsShowcase';

interface DocsProps {
  isLaunched: boolean;
}

export const Docs: React.FC<DocsProps> = ({ isLaunched }) => {
  if (!isLaunched) {
      return (
          <div className="min-h-screen pt-24 flex items-center justify-center bg-[#020617] relative overflow-hidden">
             {/* Background Effects */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500/30 to-transparent"></div>
             
             <div className="text-center p-8 max-w-lg relative z-10">
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-24 h-24 bg-red-950/20 rounded-2xl border border-red-500/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(220,38,38,0.1)]"
                 >
                    <Lock className="w-10 h-10 text-red-500" />
                 </motion.div>
                 
                 <h1 className="text-4xl font-display font-bold text-white mb-4">
                     Access <span className="text-red-500">Denied</span>
                 </h1>
                 <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                     The documentation for Frost Docs is currently encrypted. 
                     This section will automatically decrypt when the global launch timer reaches zero.
                 </p>
                 
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded font-mono text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    <span>AWAITING_LAUNCH_SEQUENCE</span>
                 </div>
             </div>
          </div>
      );
  }

  return (
    <div className="pt-20">
      <FrostDocsShowcase />
    </div>
  );
};