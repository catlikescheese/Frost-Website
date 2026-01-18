import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, FlaskConical, Map, Shield, LogIn } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

interface HeaderProps {
  onJoinWaitlist: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onJoinWaitlist }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleMobileMenu = () => {
    triggerHaptic('medium');
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Scroll spy to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'vision', 'roadmap', 'labs'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    triggerHaptic('light');
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'vision', label: 'Vision', icon: Shield },
    { id: 'roadmap', label: 'Roadmap', icon: Map },
    { id: 'labs', label: 'Labs', icon: FlaskConical },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl transition-all duration-300"
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => scrollToSection('home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              F
            </div>
            <span className="font-display font-bold text-xl tracking-widest text-white group-hover:text-cyan-100 transition-colors">FROST</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-cyan-400 hover:bg-white/5'
                }`}
              >
                {activeSection === link.id && (
                    <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white/10 border border-white/5 rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button 
                onClick={() => triggerHaptic('light')}
                className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-2"
            >
                <LogIn className="w-4 h-4" />
                Login
            </button>
            <button 
              onClick={() => { triggerHaptic('medium'); onJoinWaitlist(); }}
              className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-cyan-500 hover:border-cyan-500 transition-all duration-300 shadow-[0_0_0_rgba(6,182,212,0)] hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              Join Waitlist
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-300 hover:text-cyan-400 transition-colors"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-0 right-0 z-40 bg-[#020617] border-b border-slate-800 md:hidden overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                      activeSection === link.id
                        ? 'bg-cyan-900/20 border-cyan-500/30 text-cyan-200'
                        : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                </button>
              ))}
              <div className="h-px bg-slate-800 my-2"></div>
              <button
                className="flex items-center gap-3 p-3 rounded-lg border border-transparent text-slate-400 hover:bg-slate-900 hover:text-white"
              >
                  <LogIn className="w-5 h-5" />
                  <span className="font-medium">Login</span>
              </button>
              <button 
                onClick={() => {
                  triggerHaptic('heavy');
                  setIsMobileMenuOpen(false);
                  onJoinWaitlist();
                }}
                className="w-full py-3 rounded-lg bg-cyan-600 text-white font-bold hover:bg-cyan-500 transition-colors shadow-lg shadow-cyan-900/20"
              >
                Join Waitlist
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};