import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiDownload, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import BentoCard from '../../../Components/ui/BentoCard';

const ResumeCards = ({ delay, className }) => {
  const [selectedResume, setSelectedResume] = useState(null);
  const [mounted, setMounted] = useState(false);

  // Hydration fix for Portal
  useEffect(() => {
    setMounted(true);
  }, []);

  const isLocal = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  // ── Resume Data Configuration (Exact File Names) ──
  const resumes = {
    mern: {
      title: "MERN Stack Developer",
      file: "/mern.pdf",
      accentColor: "#3b82f6", // Blue
      glowColor: "rgba(59,130,246,0.5)",
      btnGlowClass: "group-hover:shadow-[0_0_25px_#3b82f6aa]"
    },
    ai: {
      title: "AI & ML Researcher",
      file: "/ai.pdf",
      accentColor: "#a855f7", // Purple
      glowColor: "rgba(168,85,247,0.5)",
      btnGlowClass: "group-hover:shadow-[0_0_25px_#a855f7aa]"
    }
  };

  return (
    <>
      <div className={`md:col-span-1 md:row-span-1 grid grid-rows-2 gap-3 md:gap-4 ${className}`}>

        {/* =========================================
            ১. Web Resume Button
        ========================================= */}
        <div className="relative w-full h-full group cursor-pointer">
          <BentoCard
            delay={delay}
            className="relative overflow-hidden group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 md:p-4 flex items-center justify-between hover:bg-white/[0.06] transition-all duration-300 w-full h-full"
          >
            <div className="flex flex-col relative z-10 pointer-events-none">
              <span className="lg:text-[8px] md:text-[8px] text-[16px] font-black text-blue-500 uppercase tracking-widest mb-1.5 md:mb-1">Portfolio</span>
              <h3 className="text-[24px] md:text-[11px] lg:text-sm font-semibold text-white tracking-tight leading-none">MERN Resume</h3>
            </div>
            
            <div className="h-12 w-12 md:h-10 md:w-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shrink-0 relative z-10 pointer-events-none">
              <FiDownload className="text-xl md:text-sm" />
            </div>
            
            <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-blue-500/10 blur-xl rounded-full group-hover:bg-blue-500/20 transition-all duration-500 pointer-events-none" />
          </BentoCard>

          {/* Clickable Overlay */}
          <div 
            className="absolute inset-0 z-[100] w-full h-full"
            onClick={() => setSelectedResume('mern')}
          />
        </div>

        {/* =========================================
            ২. AI & ML Resume Button
        ========================================= */}
        <div className="relative w-full h-full group cursor-pointer">
          <BentoCard
            delay={delay + 0.05}
            className="relative overflow-hidden group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 md:p-4 flex items-center justify-between hover:bg-white/[0.06] transition-all duration-300 w-full h-full"
          >
            <div className="flex flex-col relative z-10 pointer-events-none">
              <span className="lg:text-[8px] md:text-[8px] text-[16px] font-black text-purple-500 uppercase tracking-widest mb-1.5 md:mb-1">Specialized</span>
              <h3 className="text-[24px] md:text-[11px] lg:text-sm font-semibold text-white tracking-tight leading-none">AI & ML Resume</h3>
            </div>
            
            <div className="h-12 w-12 md:h-10 md:w-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all duration-500 shrink-0 relative z-10 pointer-events-none">
              <FiDownload className="text-xl md:text-sm" />
            </div>
            
            <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-purple-500/10 blur-xl rounded-full group-hover:bg-purple-500/20 transition-all duration-500 pointer-events-none" />
          </BentoCard>

          {/* Clickable Overlay */}
          <div 
            className="absolute inset-0 z-[100] w-full h-full"
            onClick={() => setSelectedResume('ai')}
          />
        </div>

      </div>

      {/* =========================================
          THE PREMIUM & NARROW RESUME MODAL
      ========================================= */}
      {mounted && createPortal(
        <AnimatePresence>
          {selectedResume && (
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(4px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/70 p-4 md:p-6"
              onClick={() => setSelectedResume(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 30, boxShadow: `0 0 0px transparent` }}
                animate={{ 
                  scale: 1, 
                  y: 0, 
                  boxShadow: `0 0 35px ${resumes[selectedResume].accentColor}30`, 
                }}
                exit={{ scale: 0.9, y: 30, boxShadow: `0 0 0px transparent` }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[300px] h-[80vh] md:h-[85vh] bg-[#030008]/90 backdrop-blur-3xl border border-white/10 rounded-[1.5rem] overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
              >
                {/* ── Modal Header ── */}
                <div className="flex items-center justify-between p-5 px-5 mt-6 bg-white/[0.01] shrink-0 ">
                  <div className="flex flex-col">
                    <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500 mb-0.5">Academic Vitae</p>
                    <h2 className="text-sm md:text-base font-bold text-white tracking-tight flex items-center gap-2.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${resumes[selectedResume].dotClass}`} style={{ boxShadow: `0 0 10px ${resumes[selectedResume].glowColor}` }} />
                      {resumes[selectedResume].title}
                    </h2>
                  </div>
                  <button 
                    onClick={() => setSelectedResume(null)}
                    className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 flex items-center justify-center text-gray-400 hover:text-red-400 transition-all duration-300 group shadow-inner"
                  >
                    <FiX className="text-xl group-hover:rotate-90 transition-transform" />
                  </button>
                </div>

                {/* ── PDF Preview Area ── */}
                {/* <div className="flex-1 w-full bg-[#030008] relative overflow-hidden ">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-xs font-medium tracking-widest uppercase pb-10">
                    <span className="animate-pulse">Loading Document...</span>
                  </div>
                  <iframe 
                    src={`${resumes[selectedResume].file}#view=Fit&scrollbar=0&toolbar=0&navpanes=0`} 
                    title="Resume Preview"
                    className="absolute inset-0 w-full h-full z-10 px-1"
                    style={{ border: 'none' }}
                  />
                </div> */}
                {/* ── PDF Preview Area (Smart Detection for Local & Live) ── */}
<div className="flex-1 w-full bg-[#030008] relative overflow-hidden mt-2">
  <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-xs font-medium tracking-widest uppercase pb-10">
    <span className="animate-pulse">Loading Document...</span>
  </div>
  
  <iframe 
    // 🔥 ম্যাজিক: লোকালহোস্টে নরমাল ভিউ, আর লাইভ সাইটে গুগল ডক্স ভিউয়ার 🔥
    src={
      isLocal 
        ? `${resumes[selectedResume].file}#view=Fit&scrollbar=0&toolbar=0&navpanes=0` 
        : `https://docs.google.com/gview?url=${window.location.origin}${resumes[selectedResume].file}&embedded=true`
    } 
    title="Resume Preview"
    className="absolute inset-0 w-full h-full z-10 px-1"
    style={{ border: 'none' }}
  />
</div>

                {/* ── Footer / Premium 3D Glass Download Button ── */}
<div className="p-4 md:p-5 bg-white/[0.01] flex justify-center shrink-0">
  <motion.a 
    href={resumes[selectedResume].file}
    download
    whileHover={{ y: -3, scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: "spring", stiffness: 400, damping: 15 }}
    className={`relative overflow-hidden group flex items-center justify-center gap-2.5 w-full py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/20 text-white text-[11px] font-black tracking-widest uppercase shadow-[0_5px_15px_rgba(0,0,0,0.3)] ${resumes[selectedResume].btnGlowClass} transition-shadow duration-300`}
  >
    {/* Glass Shiny Sweep Effect */}
    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0 pointer-events-none" />
    
    {/* Inner Accent Glow on Hover */}
    <div className={`absolute inset-x-0 bottom-0 h-10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 ${resumes[selectedResume].dotClass}`} style={{ filter: `blur(20px) opacity(0.3)`}} />

    <FiDownload className="text-lg relative z-10 group-hover:rotate-[-5deg] transition-transform duration-300" style={{ color: resumes[selectedResume].accentColor }} />
    <span className="relative z-10 mt-[1px]">Download PDF</span>
  </motion.a>
</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Tailwind Custom Shimmer Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </>
  );
};

export default ResumeCards;