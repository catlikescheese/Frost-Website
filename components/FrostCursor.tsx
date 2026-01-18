import React, { useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export const FrostCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Offset so the cursor visual is centered on the pointer
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Outer Glow Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-cyan-400/50 rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-screen shadow-[0_0_15px_rgba(34,211,238,0.5)]"
        style={{ x: cursorX, y: cursorY }}
      />
      {/* Inner Ice Core */}
      <motion.div 
         className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] hidden md:block shadow-[0_0_10px_#fff]"
         style={{ x: cursorX, y: cursorY, translateX: 13, translateY: 13 }} 
      />
      
      {/* Force hide system cursor on desktop to ensure full immersion */}
      <style>{`
        @media (min-width: 768px) {
          *, button, a { cursor: none !important; }
        }
      `}</style>
    </>
  );
};