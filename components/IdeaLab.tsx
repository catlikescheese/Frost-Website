import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Loader2, Send, Sparkles, ScanLine } from 'lucide-react';
import { evaluateBrandIdea } from '../services/geminiService';
import { LoadingState } from '../types';
import { triggerHaptic } from '../utils/haptics';

// Decryption effect component for AI text
const DecryptedText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

  useEffect(() => {
    let iteration = 0;
    let interval: any = null;
    
    const startTimeout = setTimeout(() => {
        interval = setInterval(() => {
            setDisplayedText(prev => text.split("").map((letter, index) => {
                if(index < iteration) return text[index];
                return chars[Math.floor(Math.random() * 26)];
            }).join(""));
            
            if(iteration >= text.length) clearInterval(interval);
            iteration += 1 / 2; // Speed of decryption
        }, 20); // Faster typing for feedback
    }, delay);

    return () => {
        clearInterval(interval);
        clearTimeout(startTimeout);
    };
  }, [text, delay]);

  return <span className="font-mono">{displayedText}</span>;
};

export const IdeaLab: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) {
      triggerHaptic('error');
      return;
    }

    triggerHaptic('medium');
    setStatus(LoadingState.LOADING);
    setFeedback(null);

    const result = await evaluateBrandIdea(idea);
    setFeedback(result);
    setStatus(LoadingState.SUCCESS);
    triggerHaptic('success');
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 bg-cyan-900/30 rounded-full mb-4 border border-cyan-500/30">
            <BrainCircuit className="w-6 h-6 text-cyan-400 mr-2" />
            <span className="text-cyan-200 font-semibold tracking-wide uppercase text-sm">Frost Idea Lab</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-300 mb-6">
            Help Shape Our Future
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            The final form of Frost is still crystallizing. We are a team committed to reliability and trust.
            What do you think Frost should be? Submit your vision, and our AI Core will analyze its compatibility with our brand.
          </p>
        </motion.div>

        <motion.div
          className="glass-panel p-8 rounded-2xl border-t border-cyan-500/20 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {/* Scanning Overlay during Loading */}
          {status === LoadingState.LOADING && (
             <div className="absolute inset-0 z-20 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center">
                <motion.div 
                   className="w-full h-1 bg-cyan-400/50 absolute top-0"
                   animate={{ top: ["0%", "100%", "0%"] }}
                   transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                />
             </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label htmlFor="idea" className="block text-sm font-medium text-cyan-100 mb-2">
                Your Concept for Frost
              </label>
              <div className="relative">
                <textarea
                  id="idea"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="e.g. A decentralized secure cloud storage vault that never melts..."
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all h-32 resize-none relative z-10"
                />
                <div className="absolute bottom-4 right-4 z-10">
                  <Sparkles className="w-5 h-5 text-cyan-500/50" />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={status === LoadingState.LOADING || !idea.trim()}
                className="group relative px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="flex items-center">
                  {status === LoadingState.LOADING ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing Pattern...
                    </>
                  ) : (
                    <>
                      Submit Concept
                      <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>

          {feedback && status === LoadingState.SUCCESS && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 pt-8 border-t border-white/10"
            >
              <h3 className="text-cyan-400 font-display font-bold text-lg mb-3 flex items-center gap-2">
                <ScanLine className="w-5 h-5" />
                <span className="uppercase tracking-widest text-sm">Analysis Complete</span>
              </h3>
              <div className="bg-cyan-950/30 rounded-lg p-6 border border-cyan-500/20 text-slate-200 leading-relaxed shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                 <span className="text-cyan-500 mr-2">{'>'}</span>
                 <DecryptedText text={feedback} />
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
    </section>
  );
};