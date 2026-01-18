import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { triggerHaptic } from '../utils/haptics';

const memories = [
  { 
    id: 1, 
    rotate: -6, 
    x: -10, 
    y: 10,
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop", 
    caption: "First successful compile (2AM)",
    date: "Dec 12"
  },
  { 
    id: 2, 
    rotate: 4, 
    x: 10, 
    y: -20,
    img: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=600&auto=format&fit=crop", 
    caption: "The Server Room (Closet)",
    date: "Jan 04"
  },
  { 
    id: 3, 
    rotate: -12, 
    x: -20, 
    y: 40,
    img: "https://images.unsplash.com/photo-1565514020176-db792348572d?q=80&w=600&auto=format&fit=crop", 
    caption: "Fuel supply critical",
    date: "Oct 28"
  },
  { 
    id: 4, 
    rotate: 8, 
    x: 30, 
    y: 20,
    img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop", 
    caption: "Whiteboard session #42",
    date: "Nov 15"
  },
];

export const TeamPolaroids: React.FC = () => {
  const containerRef = useRef(null);

  return (
    <section className="py-24 bg-[#050b14] overflow-hidden border-b border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            
            {/* Text Side */}
            <div className="md:w-1/3 z-10 pointer-events-none">
                <h2 className="text-3xl font-display font-bold text-white mb-4">
                    The Scrapbook
                </h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                    A collection of moments from the build. No polished marketing shots here—just the raw reality of building Frost.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Interactive • Drag Photos</span>
                </div>
            </div>

            {/* Pile Side */}
            <div ref={containerRef} className="md:w-2/3 h-[400px] relative flex items-center justify-center">
                {memories.map((item, index) => (
                    <motion.div
                        key={item.id}
                        drag
                        dragConstraints={containerRef}
                        whileHover={{ scale: 1.1, zIndex: 50, cursor: 'grab' }}
                        whileDrag={{ scale: 1.2, zIndex: 100, cursor: 'grabbing' }}
                        onDragStart={() => triggerHaptic('light')}
                        initial={{ rotate: item.rotate, x: item.x, y: item.y }}
                        className="absolute w-64 bg-white p-3 pb-8 shadow-2xl transform transition-transform duration-200"
                        style={{ rotate: item.rotate }} // Initial rotation
                    >
                        <div className="aspect-square bg-slate-200 overflow-hidden mb-3 grayscale hover:grayscale-0 transition-all duration-500">
                            <img src={item.img} alt={item.caption} className="w-full h-full object-cover pointer-events-none" />
                        </div>
                        <div className="flex justify-between items-end px-1">
                            <p className="font-handwriting text-slate-800 font-bold text-sm leading-tight transform -rotate-1 opacity-90 font-serif italic">
                                {item.caption}
                            </p>
                            <span className="text-[10px] text-slate-400 font-mono">{item.date}</span>
                        </div>
                        
                        {/* Tape effect */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/30 backdrop-blur-sm rotate-2 shadow-sm border border-white/20"></div>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};