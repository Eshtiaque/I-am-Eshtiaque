import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMicroscope, FaAward } from 'react-icons/fa';
import { GiBrain, GiPapers } from 'react-icons/gi';
import BentoCard from '../../../components/ui/BentoCard';

const ResearchAwardCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`relative overflow-hidden bg-transparent border-none p-0 group h-full shadow-2xl ${className}`}
    >
      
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
              <span className="text-[16px] font-semibold text-yellow-400 uppercase tracking-wides leading-none">Research</span>
              <h4 className="text-[11px] font-semibold text-gray-100 uppercase tracking-tight">Core Domains</h4>
            </div>
          </div>

          {/* Research Domains */}
          <div className="space-y-3 mt-4">
            <div className="flex flex-col border-l-2 border-yellow-500/40 pl-3">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] font-semibold text-gray-100 uppercase tracking-tight">Medical AI & ViT</span>
                {/* <FaMicroscope size={10} className="text-indigo-400" /> */}
              </div>
              {/* <p className="text-[8px] text-gray-400 font-medium leading-tight italic">
                Vision Transformers for disease detection.
              </p> */}
            </div>

            <div className="flex flex-col border-l-2 border-yellow-500/40 pl-3">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] font-semibold text-gray-100 uppercase tracking-tight">NLP & Defense AI</span>
                {/* <GiBrain size={10} className="text-indigo-400" /> */}
              </div>
              
            </div>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-24 h-24 bg-indigo-500/10 blur-[40px] rounded-full pointer-events-none" />
      </div>


      {/* --- Partition 2: Bottom-Right (Matte Black with Yellow Text) --- */}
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
              {/* <span className="text-[2px] font-black text-yellow-500 uppercase tracking-[0.3em]">
                BUBT Achievement
              </span> */}
              <FaAward size={20} className="text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
            </div>
            <div className="max-w-[80%]">
              <p className="text-[9px] text-yellow-500/90 font-bold uppercase leading-tight tracking-tight">
                Software Development<br/> Project Showcasing<br/> & Idea Pitching
              </p>
              <p className="text-[7px] text-gray-500 font-black uppercase mt-1">
                CSE Department, BUBT
              </p>
            </div>
          </div>

          {/* Secured 2nd Place: Bottom to Top Markup with Yellow Highlight */}
          <div className="absolute bottom-0 right-1">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: delay + 0.3 }}
              className="inline-block origin-bottom-right rotate-[-90deg] whitespace-nowrap"
            >
              <h3 className="text-xl font-black text-white uppercase leading-none tracking-tighter drop-shadow-lg">
                Secured <br/><span className="text-yellow-500">2nd Place</span>
              </h3>
            </motion.div>
          </div>
        </div>

        {/* Ambient Glow */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-600/5 blur-[80px] rounded-full pointer-events-none transition-all duration-1000 group-hover:bg-yellow-600/10" />
      </div>

    </BentoCard>
  );
};

export default ResearchAwardCard;