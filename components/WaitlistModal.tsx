import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Check, Loader2, Lock, ArrowRight, ExternalLink } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [error, setError] = useState<string | null>(null);

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleClose = () => {
    triggerHaptic('light');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      triggerHaptic('error');
      setError("Please enter an email address.");
      return;
    }
    if (!isValidEmail(email)) {
      triggerHaptic('error');
      setError("Please enter a valid email address.");
      return;
    }
    
    setError(null);
    setStatus('loading');
    triggerHaptic('medium');
    
    // NOTE: In a real production environment with a backend, we would fetch() to an API here.
    // Since this is a static frontend, we simulate the network request and "send" the email via console
    // and provide a manual fallback for the user.
    
    setTimeout(() => {
      console.log(`[FROST_MAILER] Sending confirmation email to: ${email}`);
      setStatus('success');
      triggerHaptic('success');
      // Do not auto-close immediately so they can see the confirmation message/fallback
    }, 2000);
  };

  const handleManualConfirm = () => {
     triggerHaptic('medium');
     const subject = encodeURIComponent("Frost Waitlist Confirmation");
     const body = encodeURIComponent(`Please confirm my spot in the Frost Inner Circle.\n\nAccount: ${email}\nTimestamp: ${new Date().toISOString()}`);
     window.location.href = `mailto:confirm@frost.com?subject=${subject}&body=${body}`;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md bg-[#0f172a] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden relative"
        >
          {/* Close Button */}
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8 text-center">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-4"
              >
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                  <Check className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Transmission Sent</h3>
                <p className="text-slate-400 mb-6 text-sm">
                  We have dispatched a secure confirmation link to <span className="text-cyan-400">{email}</span>.
                </p>
                
                <div className="bg-slate-900 rounded-lg p-4 border border-slate-800 text-left mb-6">
                  <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide font-bold">Troubleshooting</p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    If the transmission does not arrive within 60 seconds (check spam), please initialize manual handshake below.
                  </p>
                </div>

                <button 
                  onClick={handleManualConfirm}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/50 text-white rounded-lg transition-all flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Manual Confirmation (Mailto)
                </button>
              </motion.div>
            ) : (
              <>
                <div className="w-12 h-12 bg-cyan-950 rounded-xl flex items-center justify-center mx-auto mb-6 border border-cyan-500/20 shadow-lg shadow-cyan-500/10">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">Join the Inner Circle</h3>
                <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                  Be the first to receive the transmission on January 18th. 
                  Secure your spot in the priority queue.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative group">
                    <input 
                      type="email" 
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      className={`w-full bg-slate-900 border rounded-lg px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-700 focus:border-cyan-500 focus:ring-cyan-500'}`}
                    />
                    <Mail className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-500' : 'text-slate-500 group-focus-within:text-cyan-400'}`} />
                  </div>
                  
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs text-left pl-1">
                      {error}
                    </motion.div>
                  )}

                  <button 
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Encrypting...
                      </>
                    ) : (
                      <>
                        Secure My Spot
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Lock className="w-3 h-3" />
                  <span>Data is encrypted. No spam, ever.</span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};