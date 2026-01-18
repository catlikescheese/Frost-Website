import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Fingerprint, RefreshCcw, MousePointer2 } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

export const FrostSurface: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isFullyCleared, setIsFullyCleared] = useState(false);
  const drawCountRef = useRef(0);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    
    // Fill with "Frost" - thicker, colder look
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    gradient.addColorStop(1, 'rgba(230, 240, 255, 0.9)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add realistic frost noise
    for (let i = 0; i < canvas.width; i += 3) {
      for (let j = 0; j < canvas.height; j += 3) {
        if (Math.random() > 0.85) {
          ctx.fillStyle = `rgba(200, 230, 255, ${Math.random() * 0.3})`;
          ctx.fillRect(i, j, 2, 2);
        }
      }
    }
  };

  useEffect(() => {
    initCanvas();
    const handleResize = () => {
        if (!isFullyCleared) initCanvas();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isFullyCleared]);

  const resetFrost = () => {
      triggerHaptic('medium');
      setIsFullyCleared(false);
      setHasInteracted(false);
      // Timeout ensures the DOM element exists again before drawing
      setTimeout(initCanvas, 100);
  };

  const checkCoverage = () => {
    if (isFullyCleared) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const sampleStep = 40; // Optimization
    let totalPoints = 0;
    let clearPoints = 0;

    try {
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        for (let y = 0; y < height; y += sampleStep) {
            for (let x = 0; x < width; x += sampleStep) {
                totalPoints++;
                const index = (y * width + x) * 4;
                if (data[index + 3] < 50) { // Check alpha
                    clearPoints++;
                }
            }
        }

        // 20% cleared triggers the cinematic reveal
        if (totalPoints > 0 && clearPoints / totalPoints > 0.20) {
            setIsFullyCleared(true);
            triggerHaptic('success');
        }
    } catch (e) { }
  };

  const draw = (x: number, y: number) => {
    if (isFullyCleared) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!hasInteracted) setHasInteracted(true);

    // 1. MELTING EFFECT
    // Use destination-out to remove the frost.
    // We use a radial gradient to create soft edges (melting look) rather than hard edges.
    ctx.globalCompositeOperation = 'destination-out';
    
    const size = 50;
    const gradient = ctx.createRadialGradient(x, y, size * 0.2, x, y, size);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');   // Center is fully cleared
    gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.5)'); // Middle is semi-cleared
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');     // Edge fades out smoothly

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    // Add a secondary random blob to make the stroke organic/irregular
    const offX = (Math.random() - 0.5) * 20;
    const offY = (Math.random() - 0.5) * 20;
    const gradient2 = ctx.createRadialGradient(x + offX, y + offY, size * 0.1, x + offX, y + offY, size * 0.6);
    gradient2.addColorStop(0, 'rgba(0, 0, 0, 0.8)');
    gradient2.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient2;
    ctx.beginPath();
    ctx.arc(x + offX, y + offY, size * 0.6, 0, Math.PI * 2);
    ctx.fill();

    // 2. WET EDGE / RIPPLE SIMULATION
    // Switch to source-over to draw ON TOP of the canvas.
    // We draw a very faint, white stroke to simulate the "water tension" or "glass edge" where the frost was removed.
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.8, 0, Math.PI * 2);
    ctx.stroke();

    drawCountRef.current++;
    if (drawCountRef.current % 5 === 0) {
        checkCoverage();
    }
  };

  const handleMove = (x: number, y: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      draw(x - rect.left, y - rect.top);
    }
  };

  return (
    <section className="relative h-[700px] w-full overflow-hidden my-24 border-y border-slate-800 group">
        
        {/* The "Real World" (Hidden Layer) */}
        <div className="absolute inset-0 bg-[#020617] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <motion.div 
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"
                initial={{ filter: "grayscale(100%) blur(10px)", scale: 1.1 }}
                animate={isFullyCleared ? { filter: "grayscale(0%) blur(0px)", scale: 1 } : { filter: "grayscale(100%) blur(10px)", scale: 1.1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            />
            
            {/* Overlay Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/70 transition-opacity duration-1000 ${isFullyCleared ? 'opacity-80' : 'opacity-90'}`}></div>

            {/* Hint Badge - Appears when cleared */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isFullyCleared ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ delay: 1 }}
                className="absolute top-8 right-8 z-20 flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-3 py-1"
            >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] font-mono font-bold text-green-400 tracking-widest uppercase">Live Terminal Access</span>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isFullyCleared ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.5, duration: 1 }}
                whileHover={isFullyCleared ? { scale: 1.02, rotate: 0 } : {}}
                className={`relative z-10 max-w-xl p-8 bg-black/40 backdrop-blur-xl rounded-lg border border-white/10 rotate-1 shadow-2xl ${isFullyCleared ? 'cursor-pointer hover:border-cyan-500/50 hover:shadow-cyan-500/10 transition-all' : ''}`}
                onClick={() => { if(isFullyCleared) triggerHaptic('medium'); }}
            >
                {/* Interactive Hint Indicator */}
                {isFullyCleared && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="absolute -right-4 -top-4 bg-cyan-600 text-white p-2 rounded-full shadow-lg"
                    >
                        <MousePointer2 className="w-4 h-4" />
                    </motion.div>
                )}

                {/* Visual "Paper Clip" */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-zinc-800/80 rounded-sm shadow-lg flex items-center justify-center gap-2 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">REC_0042.wav</span>
                </div>

                <div className="font-serif italic text-slate-200 text-lg md:text-xl leading-relaxed space-y-4">
                    <p>
                        "People think 'Future Tech' means polished chrome and AI generated text. 
                        But Frost was born here—on this messy desk, at 3:42 AM, surrounded by cold coffee and compiler errors."
                    </p>
                    <p>
                        "We aren't hiding behind the frost. We're just insulating the warmth of the work."
                    </p>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4">
                    {/* Simplified Signature Area */}
                    <div>
                        <div className="text-sm font-bold text-white tracking-wide">Arian Abser</div>
                        <div className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest">Co-Founder • Internal Memo</div>
                    </div>
                    <div className="ml-auto opacity-70">
                         <Fingerprint className="w-10 h-10 text-white/20" />
                    </div>
                </div>
            </motion.div>
        </div>

        {/* The Frost Layer */}
        <AnimatePresence>
            {!isFullyCleared && (
                <motion.div 
                    ref={containerRef} 
                    className="absolute inset-0 cursor-crosshair touch-none z-20"
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                >
                    <canvas
                        ref={canvasRef}
                        onMouseDown={(e) => { setIsDrawing(true); triggerHaptic('medium'); handleMove(e.clientX, e.clientY); }}
                        onMouseUp={() => setIsDrawing(false)}
                        onMouseLeave={() => setIsDrawing(false)}
                        onMouseMove={(e) => { if (isDrawing) handleMove(e.clientX, e.clientY); }}
                        onTouchStart={(e) => { setIsDrawing(true); triggerHaptic('medium'); handleMove(e.touches[0].clientX, e.touches[0].clientY); }}
                        onTouchEnd={() => setIsDrawing(false)}
                        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
                        className="w-full h-full"
                    />
                    
                    {!hasInteracted && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-slate-800 flex flex-col items-center gap-4 text-center"
                        >
                            <div className="bg-white/90 p-4 rounded-full shadow-[0_0_50px_rgba(255,255,255,0.8)] backdrop-blur-xl animate-pulse">
                                <Hand className="w-8 h-8 text-cyan-900" />
                            </div>
                            <div className="bg-black/50 backdrop-blur-md text-white px-6 py-2 rounded-full border border-white/20">
                                <span className="text-sm font-bold uppercase tracking-widest">Touch to melt</span>
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>

        {/* Reset Button (Only visible when cleared) */}
        {isFullyCleared && (
             <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={resetFrost}
                className="absolute bottom-6 right-6 z-30 flex items-center gap-2 px-4 py-2 bg-slate-900/50 hover:bg-slate-900 backdrop-blur-md border border-white/20 rounded-full text-slate-300 text-xs font-bold uppercase tracking-wide transition-all"
             >
                <RefreshCcw className="w-3 h-3" />
                Refreeze
             </motion.button>
        )}
    </section>
  );
};