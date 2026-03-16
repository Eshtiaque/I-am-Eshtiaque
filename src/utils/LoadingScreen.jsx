import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);

          setTimeout(() => onComplete(), 500); 
          return 100;
        }
        return oldProgress + 5; 
      });
    }, 30); 

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}

      exit={{ opacity: 0, y: "-100%" }} 
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] bg-[#030108] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── Glowing Background Elements ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-pink-500/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-purple-500/20 blur-[80px] rounded-full pointer-events-none" />

      {/* ── Core Content ── */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Signature Font Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-normal text-white mb-6 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] tracking-wide"
          style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive" }}
        >
          Eshtiaque Ahmed
        </motion.h1>

        {/* Percentage Text */}
        <div className="text-pink-400 font-bold text-lg md:text-xl tracking-widest mb-3 font-mono">
          {progress}%
        </div>

        {/* Loading Progress Bar */}
        <div className="w-48 md:w-64 h-[3px] bg-white/10 rounded-full overflow-hidden mb-6 shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>

        {/* Subtext */}
        <p className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold animate-pulse">
          Initializing Systems...
        </p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;