import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Terminal, Hash, Music, Volume2 } from 'lucide-react';

interface LogMessage {
  id: string;
  user: string;
  color: string;
  time: string;
  message: string;
  isSystem?: boolean;
}

const logs: LogMessage[] = [
  { id: '1', user: 'arian', color: 'text-cyan-400', time: '02:14 AM', message: "Guys, the sync engine is finally stable. I just wrote a doc on my phone and it appeared on my laptop instantly." },
  { id: '2', user: 'abdullah', color: 'text-green-400', time: '02:15 AM', message: "Nice. Did you fix the conflict resolution bug with the emojis?" },
  { id: '3', user: 'ian', color: 'text-purple-400', time: '02:16 AM', message: "Technically... I just disabled the clown emoji. It was breaking the CRDT merge logic." },
  { id: '4', user: 'arian', color: 'text-cyan-400', time: '02:16 AM', message: "Ian. Put the clown back." },
  { id: '5', user: 'system', color: 'text-slate-500', time: '02:20 AM', message: "ian deployed commit 8f3a21: 're-enabled vital clown infrastructure'", isSystem: true },
  { id: '6', user: 'abdullah', color: 'text-green-400', time: '03:45 AM', message: "I'm going to sleep. Don't touch the database." },
  { id: '7', user: 'arian', color: 'text-cyan-400', time: '04:12 AM', message: "Narrator: He touched the database." },
];

const songs = [
    "Daft Punk - Veridis Quo",
    "Aphex Twin - #3",
    "Carbon Based Lifeforms - Photosynthesis",
    "Tycho - Awake"
];

export const DevLogs: React.FC = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [songIndex, setSongIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setSongIndex(prev => (prev + 1) % songs.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-[#020617] relative">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-white mb-2 flex items-center justify-center gap-2">
                <Terminal className="w-6 h-6 text-slate-500" />
                Dev_Logs_Archive
            </h2>
            <p className="text-slate-400 text-sm">Real chatter from the Frost engineering channel.</p>
        </div>

        <div ref={containerRef} className="bg-[#050b14] rounded-xl border border-slate-800 p-6 shadow-2xl relative overflow-hidden font-mono text-sm group">
            {/* Window Controls */}
            <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                <span className="ml-auto text-xs text-slate-600 flex items-center gap-1">
                    <Hash className="w-3 h-3" /> engineering-general
                </span>
            </div>

            <div className="space-y-4 mb-8">
                {logs.map((log, index) => (
                    <motion.div 
                        key={log.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 }}
                        className={`flex gap-3 ${log.isSystem ? 'items-center justify-center py-2 opacity-60' : 'items-start'}`}
                    >
                        {!log.isSystem ? (
                            <>
                                <div className="mt-0.5 min-w-[60px] text-[10px] text-slate-600 text-right select-none pt-0.5">{log.time}</div>
                                <div className={`font-bold ${log.color} select-none`}>
                                    {log.user}:
                                </div>
                                <div className="text-slate-300 leading-relaxed">
                                    {log.message}
                                </div>
                            </>
                        ) : (
                            <div className="text-xs text-slate-600 italic flex items-center gap-2">
                                <span>{'>'}</span> {log.message}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Simulated Input Area */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-slate-600">
                <div className="flex items-center gap-2">
                    <span className="text-cyan-500">{'>'}</span>
                    <span className="animate-pulse">|</span>
                </div>
            </div>

            {/* Music Player Status Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-slate-900 border-t border-slate-800 flex items-center px-4 justify-between">
                 <div className="flex items-center gap-3">
                    <div className="flex gap-1 items-end h-3 mb-0.5">
                        <motion.div animate={{ height: [4, 10, 6, 12, 4] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-cyan-500/50 rounded-t-sm"></motion.div>
                        <motion.div animate={{ height: [8, 4, 12, 6, 8] }} transition={{ repeat: Infinity, duration: 1.1 }} className="w-1 bg-cyan-500/50 rounded-t-sm"></motion.div>
                        <motion.div animate={{ height: [5, 9, 4, 10, 5] }} transition={{ repeat: Infinity, duration: 0.9 }} className="w-1 bg-cyan-500/50 rounded-t-sm"></motion.div>
                    </div>
                    <div className="flex items-center gap-2 overflow-hidden w-48">
                         <Music className="w-3 h-3 text-cyan-500" />
                         <AnimatePresence mode="wait">
                             <motion.span 
                                key={songIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-[10px] text-slate-400 font-medium truncate"
                             >
                                {songs[songIndex]}
                             </motion.span>
                         </AnimatePresence>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <Volume2 className="w-3 h-3 text-slate-600" />
                    <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="w-[70%] h-full bg-slate-600"></div>
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </section>
  );
};