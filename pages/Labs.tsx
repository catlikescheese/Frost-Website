import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical } from 'lucide-react';
import { FrostSurface } from '../components/FrostSurface';
import { SearchPrototype } from '../components/SearchPrototype';
import { IdeaLab } from '../components/IdeaLab';

export const Labs: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      <div className="container mx-auto px-6 mb-12 text-center">
         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-6"
        >
            <FlaskConical className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Experimental Division</span>
        </motion.div>
        <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
        >
            Frost <span className="text-cyan-400">Labs</span>
        </motion.h1>
        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
        >
            Where we break things so the core product stays unbreakable.
        </motion.p>
      </div>

      <FrostSurface />
      <SearchPrototype />
      <IdeaLab />
    </div>
  );
};