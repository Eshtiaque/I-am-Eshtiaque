import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';
import { Link } from 'react-router-dom';

const WebProjectsCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`relative overflow-hidden bg-[#022c22] border border-emerald-900/30 p-0 group h-full shadow-lg cursor-pointer ${className}`}
    >

      {/* --- Full Background Image --- */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <img
          src="/Screenshot 2026-02-25 190314.png"
          alt="Web Ecosystems"
          className="w-full h-full object-cover object-left-top transition-opacity duration-500"
        />
      </motion.div>

      {/* --- Green Gradient Overlay --- */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-800/100 to-emerald-400/20 opacity-90 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none mix-blend-multiply" />

      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent pointer-events-none" />

      {/* --- Minimal Content --- */}
      <div className="absolute inset-0 p-5 flex flex-col justify-end z-10">
        <div className="flex items-end justify-between w-full">

          {/* --- Refined Typography --- */}
          <div className="flex items-end drop-shadow-2xl">
            <span className="text-[5.5rem] md:text-[6.5rem] font-black text-white leading-[0.85] tracking-tighter">
              M
            </span>

            <div className="flex flex-col  ml-1 ">
              <span className="text-2xl uppercase md:text-3xl font-bold text-white leading-none tracking-tight">
                ern
              </span>
              <span className="text-[10px] md:text-xs font-black text-emerald-400 uppercase tracking-[0.3em] leading-none">
                Ecosystems
              </span>
            </div>
          </div>

          {/* Glassmorphism Arrow Button */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg group-hover:bg-emerald-500 group-hover:border-emerald-400 transition-colors duration-300 mb-1"
          >
            <Link to="/webProjects">
            <FiArrowUpRight className="text-white w-5 h-5 md:w-6 md:h-6" />
            </Link>
          </motion.div>

        </div>
      </div>

    </BentoCard>
  );
};

export default WebProjectsCard;