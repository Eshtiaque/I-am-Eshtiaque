import React from 'react';
import { motion } from 'framer-motion';
import { FaAward } from 'react-icons/fa';
import { GiPapers } from 'react-icons/gi';
import BentoCard from '../../../Components/ui/BentoCard';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft
} from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';


const ResearchAwardCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`relative overflow-hidden bg-transparent border-none p-0 group h-full shadow-2xl ${className}`}
    >

      {/* ========================================================
          DESKTOP / LAPTOP VIEW (OVERLAY SPLIT DESIGN)
      ======================================================== */}
      <Link to="/research">
      <div className="hidden md:block w-full h-full">
        {/* --- Partition 1: Top-Left (Indigo Research Part) --- */}
        <div
          className="absolute inset-0 z-20 border border-indigo-500/20 p-5 shadow-2xl overflow-hidden"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 0 100%)',
            transform: 'translate(-2px, -2px)'
          }}
        >
          <div className="relative z-10 max-w-[70%]">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-yellow-500/10 border border-indigo-500/20 text-yellow-400">
                <GiPapers size={14} />
              </div>
              <div className="flex flex-col">
                <span className="text-[16px] font-semibold text-yellow-400 uppercase tracking-widest leading-none">Research</span>
                                <div className="absolute -top-1 -right-6 z-20 text-yellow-400 group-hover:text-white transition-all duration-300">
                                        <FiArrowUpRight size={24} />
                                      </div>

                <h4 className="text-[11px] font-semibold text-gray-100 uppercase tracking-tight">Core Domains</h4>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              <div className="flex flex-col border-l-2 border-yellow-500/40 pl-3">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-semibold text-gray-100 uppercase tracking-tight">Medical AI & ViT</span>
                </div>
              </div>

              <div className="flex flex-col border-l-2 border-yellow-500/40 pl-3">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-semibold text-gray-100 uppercase tracking-tight">NLP & Defense AI</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-24 h-24 bg-indigo-500/10 blur-[40px] rounded-full pointer-events-none" />
        </div>

        {/* --- Partition 2: Bottom-Right (Matte Black with Yellow Text) --- */}
        <Link to="/achievements">
        <div
          className="absolute inset-0 z-10 bg-gradient-to-tl from-[#0a0a0a] via-[#121212] to-black p-5 flex flex-col justify-end items-end"
          style={{
            clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
            transform: 'translate(2px, 2px)'
          }}
        >
          <div className="relative z-30 text-right flex flex-col items-end w-full h-full justify-between">
            <div className="flex flex-col items-end mt-10">
              <div className="flex items-center gap-1.5 mb-1.5 justify-end">
                <FaAward size={20} className="text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
              </div>
              <div className="max-w-[80%]">
                <p className="text-[9px] text-yellow-500/90 font-bold uppercase leading-tight tracking-tight">
                  Software Development<br /> Project Showcasing<br /> & Idea Pitching
                </p>
                <p className="text-[7px] text-gray-500 font-black uppercase mt-1">
                  CSE Department, BUBT
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 right-1">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: delay + 0.3 }}
                className="inline-block origin-bottom-right rotate-[-90deg] whitespace-nowrap"
              >
                <h3 className="text-xl font-black text-white uppercase leading-none tracking-tighter drop-shadow-lg">
                  Secured <br /><span className="text-yellow-500">2nd Place</span>
                </h3>
              </motion.div>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-600/5 blur-[80px] rounded-full pointer-events-none transition-all duration-1000 group-hover:bg-yellow-600/10" />
        </div>
        </Link>
      </div>
      </Link>



      {/* ========================================================
          MOBILE VIEW
      ======================================================== */}
      {/* --- Bottom Award Part for Mobile (ULTRA STYLISH UI) --- */}
      {/* ========================================================
    MOBILE VIEW (ULTRA PREMIUM)
======================================================== */}
      <div className="block md:hidden w-full h-[320px] relative bg-[#050505] rounded-2xl overflow-hidden shadow-2xl">

        {/* --- TOP: Research Part (Tech Vibe) --- */}
        <Link to="/research">
        <div className="absolute top-0 left-0 w-full h-[50%] p-5 bg-gradient-to-br from-[#0a0a0a] to-transparent z-10">
          {/* Ambient Top Glow */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-indigo-600/10 blur-[40px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex items-center gap-6 mb-4">
            {/* Glowing Icon Wrapper */}
            <div className="p-2  text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              {/* <GiPapers size={18} /> */}
              <div className="absolute border rounded-full border-indigo-400 top-1 -left-4 z-20 text-indigo-400 group-hover:text-white transition-all duration-300">
                                        <FiArrowUpRight size={44} />
                                      </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[38px] sm:text-[32px] md:text-[32px] font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-indigo-500 uppercase tracking-widest leading-none drop-shadow-sm">
                Research 
              </span>
              
              <h4 className="text-[9px] font-bold text-indigo-500/70 uppercase tracking-[0.2em] mt-1">Core Domains</h4>
            </div>
          </div>

          {/* Modern List with Glowing Line */}
          <div className=" mt-2 pl-1 flex justify-center items-center gap-2">
            <div className="relative pl-3">
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-400 to-indigo-400/10 rounded-full" />
              <span className="text-[12px] font-bold text-gray-200 uppercase tracking-wide drop-shadow-md">Medical AI & ViT</span>

            </div>
            <div className="relative pl-3">
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-400 to-purple-400/10 rounded-full" />
              <span className="text-[12px] font-bold text-gray-200 uppercase tracking-wide drop-shadow-md">NLP & Defense AI</span>
            </div>
          </div>
        </div>
        </Link>

        {/* --- BOTTOM: Award Part (Glassmorphic Gold) --- */}
        <Link to="/achievements">
        <div className="absolute bottom-0 left-0 w-full h-[50%] p-5 flex flex-col justify-end overflow-hidden z-20
      bg-[#0a0a0a]/80 backdrop-blur-xl 
      border-t border-yellow-500/20 
      rounded-t-[24px] shadow-[0_-15px_30px_rgba(234,179,8,0.05)]"
        >
          {/* Top Notch Edge (Design Detail) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-yellow-500/20 rounded-b-full" />

          {/* Ambient Bottom Glow */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-yellow-500/10 blur-[50px] rounded-full pointer-events-none z-0" />

          {/* Content Container */}
          <div className="relative flex justify-between items-end w-full h-full z-10">

            {/* LEFT: Secured 2nd Place (Hero Text) */}
            <div className="flex flex-col mb-1">
              <motion.div
                initial={{ x: -15, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: delay + 0.2 }}
              >
                <span className="text-[12px] font-black text-yellow-500/80 uppercase tracking-[0.2em] mb-1 block">
                  Secured
                </span>
                <h3 className="text-8xl font-black text-white leading-none tracking-tighter drop-shadow-[0_2px_10px_rgba(234,179,8,0.3)]">
                  2<span className="text-yellow-500 text-xl font-bold">ND</span>
                </h3>
              </motion.div>
            </div>

            {/* RIGHT: Details & Tags */}
            <div className="flex flex-col items-end text-right w-[60%]">

              {/* Floating Award Icon */}
              {/* <div className="p-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded-full mb-2.5 backdrop-blur-md shadow-[0_0_10px_rgba(234,179,8,0.2)]">
          <FaAward size={24} className="text-yellow-400" />
        </div> */}

              {/* Text Details */}
              <p className="md:text-[24px] sm:text-[20px] lg:text-[24px] text-gray-100 font-bold uppercase leading-[1.3] tracking-tight">
                Software Dev <br /> <span className="text-gray-400 font-semibold">Project Showcase</span>
              </p>

              {/* Glowing Pill Tag for Location */}
              <div className="mt-2.5 px-2 py-1 rounded-md flex items-center gap-1.5 shadow-sm">
                <div className="w-1 h-1 rounded-full bg-yellow-500" />
                <span className="text-[10px] font-black text-yellow-500 uppercase ">
                  Bangladesh University of Business and Technology
                </span>
              </div>

            </div>

          </div>
        </div>
        </Link>
        

      </div>
    </BentoCard>
  );
};

export default ResearchAwardCard;