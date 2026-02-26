import React from 'react';
import { motion } from 'framer-motion';
import { FaXTwitter } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';

const XCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-1 hover:border-t-blue-500  md:row-span-1 relative overflow-hidden bg-[#050505]  px-3.5 pb-3.5 pt-3.5 flex flex-col justify-between group cursor-pointer ${className}`}
    >

      {/* --- Background: Subtle Tech Map & Aura --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none grayscale invert transition-opacity group-hover:opacity-[0.07]">
        <svg width="100%" height="100%"><defs><pattern id="x-map" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M 25 0 L 0 0 0 25" fill="none" stroke="white" strokeWidth="0.5" /></pattern></defs><rect width="100%" height="100%" fill="url(#x-map)" /></svg>
      </div>

      {/* --- Top: Profile & Branding --- */}
      <div className="relative z-10 flex justify-between items-start mb-1">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full border border-white/10 overflow-hidden bg-[#121212] shadow-inner">
            <img
              src="/WhatsApp Image 2026-01-01 at 12.08.27 AM.jpeg"
              alt="Eshtiaque Ahmed"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <h4 className="text-[14px] font-medium text-blue-500 tracking-tighter">Eshtiaque Ahmed</h4>
            <span className="text-[9px] font-medium text-gray-500 uppercase tracking-widest">@Eshtiaque_07</span>
          </div>
        </div>
        <FaXTwitter className="text-white text-2xl opacity-60 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* --- Middle: The Powerful Quote --- */}
      <div className="relative z-10 my-1">
        <p className="font-serif italic text-[18px] md:text-[11px] text-indigo-100/90 leading-relaxed tracking-wide">
    "Face the <span className="text-white font-bold not-italic">Failure</span>, until the <span className="text-white font-bold not-italic">Failure</span> fails to face you"
  </p>
      </div>

      {/* --- Bottom: Unified Action Button --- */}
      <div className="relative z-10 mt-auto">
        <a
          href="https://x.com/Eshtiaque_07"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full"
        >
          <motion.div
            whileHover={{ y: -2 }}
            className="h-8 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center gap-2 group/btn transition-all hover:bg-white/[0.08] hover:border-white/20"
          >
            <span className="text-[8px] font-black text-blue-500 uppercase tracking-[0.2em]">Follow on X</span>
            <FiArrowUpRight size={10} className="text-gray-500 group-hover/btn:text-white transition-colors" />
          </motion.div>
        </a>
      </div>

      {/* Glossy Overlay Sweep */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

      {/* Subtle Glow Ring on Hover */}
      <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-white/5 blur-[40px] rounded-full pointer-events-none group-hover:bg-white/10 transition-all duration-700" />
    </BentoCard>
  );
};

export default XCard;