import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Timer } from 'lucide-react';

const Bar = ({ label, value, color, delay, suffix = 'ms' }: { label: string, value: number, color: string, delay: number, suffix?: string }) => {
  // Calculated width percentage based on max value (approx 800ms for GDocs)
  const widthPercentage = Math.min((value / 900) * 100, 100);
  
  return (
    <div className="mb-6">
      <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 text-slate-400">
        <span>{label}</span>
        <span className={color === 'bg-cyan-500' ? 'text-cyan-400' : 'text-slate-500'}>{value}{suffix}</span>
      </div>
      <div className="h-4 bg-slate-800/50 rounded-full overflow-hidden relative">
        <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: `${widthPercentage}%` }}
            transition={{ duration: 1, delay, type: "spring" }}
            viewport={{ once: true }}
            className={`h-full ${color} rounded-full`}
        />
        {/* Striped overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-20"></div>
      </div>
    </div>
  );
};

export const PerformanceComparison: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6 max-w-5xl">
         <div className="grid md:grid-cols-2 gap-16 items-center">
             
             {/* Text Side */}
             <div>
                 <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950 border border-cyan-500/30 rounded-full mb-6">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <span className="text-cyan-200 text-xs font-bold uppercase">Performance Benchmarks</span>
                 </div>
                 <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                     Speed isn't a feature.<br/>
                     It's the product.
                 </h2>
                 <p className="text-slate-400 text-lg leading-relaxed mb-8">
                     We benchmarked Frost v0.5.2 against industry standards. Because Frost runs locally via WASM, input latency is virtually non-existent compared to cloud-based editors.
                 </p>
                 <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-500 font-mono">
                    * Benchmarks performed on MacBook Air M2, 100k word document.
                 </div>
             </div>

             {/* Chart Side */}
             <div className="bg-[#0b1221] p-8 rounded-2xl border border-slate-800 shadow-2xl relative">
                 <div className="absolute top-4 right-4 text-slate-600">
                    <Timer className="w-6 h-6" />
                 </div>
                 
                 <h3 className="text-white font-bold mb-8">Input Latency (Lower is Better)</h3>
                 
                 <Bar label="Frost Docs v0.5.2" value={12} color="bg-cyan-500" delay={0.2} />
                 <Bar label="VS Code (Native)" value={24} color="bg-slate-600" delay={0.4} />
                 <Bar label="Notion (Web)" value={140} color="bg-slate-700" delay={0.6} />
                 <Bar label="Google Docs" value={380} color="bg-slate-800" delay={0.8} />

             </div>
         </div>
      </div>
    </section>
  );
};