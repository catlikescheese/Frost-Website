import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, User, HeartHandshake, Coffee, Plus } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="bg-[#0f172a] p-8 rounded-xl border border-slate-800 hover:border-cyan-500/30 transition-all duration-300 group"
  >
    <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-700 group-hover:border-cyan-500/50">
      <Icon className="w-6 h-6 text-slate-300 group-hover:text-cyan-400 transition-colors" />
    </div>
    <h3 className="text-xl font-display font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">
      {desc}
    </p>
  </motion.div>
);

const TeamMember = ({ role, name, quote, delay, coffees, onGiveCoffee }: { role: string, name: string, quote: string, delay: number, coffees: number, onGiveCoffee: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="flex flex-col p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-cyan-500/20 transition-all group"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-900 to-slate-800 flex items-center justify-center shrink-0 border border-white/10 shadow-lg shadow-cyan-900/20">
        <User className="w-5 h-5 text-cyan-200" />
      </div>
      <div>
        <h4 className="text-white font-bold text-lg">{name}</h4>
        <p className="text-cyan-500 text-xs uppercase tracking-wider font-semibold">{role}</p>
      </div>
    </div>
    
    <div className="relative mb-6">
      <span className="absolute -top-2 -left-1 text-4xl text-slate-700 font-serif opacity-30">"</span>
      <p className="text-slate-300 text-sm leading-relaxed italic pl-4 border-l-2 border-cyan-900/50 min-h-[60px]">
        {quote}
      </p>
    </div>

    <div className="mt-auto pt-4 border-t border-slate-800/50 flex items-center justify-between">
       <span className="text-xs text-slate-500 font-mono">CAFFEINE_LEVEL</span>
       <button 
         onClick={() => { triggerHaptic('medium'); onGiveCoffee(); }}
         className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-cyan-900/30 border border-slate-700 hover:border-cyan-500/50 rounded-full transition-all group/btn"
       >
          <Coffee className="w-3 h-3 text-amber-500 group-hover/btn:animate-bounce" />
          <span className="text-xs font-bold text-slate-200 w-6 text-center">{coffees}</span>
          <Plus className="w-3 h-3 text-slate-500 group-hover/btn:text-cyan-400" />
       </button>
    </div>
  </motion.div>
);

export const About: React.FC = () => {
  const [coffeeCounts, setCoffeeCounts] = useState({
    arian: 142,
    abdullah: 312,
    ian: 89
  });

  const incrementCoffee = (person: keyof typeof coffeeCounts) => {
    setCoffeeCounts(prev => ({
      ...prev,
      [person]: prev[person] + 1
    }));
  };

  return (
    <section id="vision" className="py-24 relative bg-slate-950">
      <div className="container mx-auto px-6">
        
        {/* Main Vision */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <div className="inline-block px-3 py-1 bg-cyan-950 text-cyan-400 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              Our Vision
            </div>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight"
            >
              Technology with a <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Human Pulse</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-lg leading-relaxed mb-8"
            >
              At Frost, we aren't faceless code. We are a small, passionate team building something that matters. 
              In a digital world full of noise, we want to create a quiet, reliable space you can trust.
              We believe the future isn't just about faster chips—it's about better connections.
            </motion.p>
          </div>

          <div className="grid gap-6">
            <FeatureCard 
              icon={ShieldCheck} 
              title="Unshakeable Trust" 
              desc="We treat your data and your time with the respect they deserve. Reliability is our love language." 
              delay={0.2} 
            />
            <FeatureCard 
              icon={HeartHandshake} 
              title="Built for People" 
              desc="No dark patterns. No confusing loops. Just a clean, cool experience designed for humans, by humans." 
              delay={0.4} 
            />
          </div>
        </div>

        {/* The Human Element */}
        <div className="border-t border-slate-800 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-display font-bold text-white mb-4">Meet the Builders</h3>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We are the people behind the screen, working late nights to bring Frost to life.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
             <TeamMember 
               name="Arian Abser" 
               role="Co-Founder & Lead" 
               quote="I wanted to build something that feels as permanent as a glacier, but moves like water. Frost is about lasting value."
               delay={0}
               coffees={coffeeCounts.arian}
               onGiveCoffee={() => incrementCoffee('arian')}
             />
             <TeamMember 
               name="Abdullah Al-Mahdi" 
               role="Co-Founder & Tech Lead" 
               quote="Code should be clean, honest, and robust. We aren't cutting corners; we are carving a foundation."
               delay={0.1}
               coffees={coffeeCounts.abdullah}
               onGiveCoffee={() => incrementCoffee('abdullah')}
             />
             <TeamMember 
               name="Ian Ting" 
               role="Engineering & Strategy" 
               quote="Innovation happens when you strip away the unnecessary. We're focused on what actually helps people."
               delay={0.2}
               coffees={coffeeCounts.ian}
               onGiveCoffee={() => incrementCoffee('ian')}
             />
          </div>
        </div>

      </div>
    </section>
  );
};