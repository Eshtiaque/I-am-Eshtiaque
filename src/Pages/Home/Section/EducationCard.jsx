import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import BentoCard from '../../../components/ui/BentoCard';
//public/pexels-adi-k-182036-3222255.jpg

const EducationCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay} 
      className={`md:col-span-2 md:row-span-1 hover:border-blue-400 relative overflow-hidden group border border-white/5 bg-[#080808] transition-all duration-500 hover:border-blue-500/30 ${className}`}
    >
      {/* Background: Blueprint with Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-30  brightness-150 pointer-events-none group-hover:scale-105 transition-transform duration-700"
        style={{
          backgroundImage: `url('/public/istockphoto-1161035028-612x612.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent z-0" />

      {/* Main Content Container */}
      <div className="relative z-10 h-full w-full  flex flex-col justify-between">
        
        {/* Top Section: Header & Action */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            {/* Animated Icon Box */}
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-400 border border-white/10 shrink-0 group-hover:border-blue-500/50 group-hover:bg-blue-500/5 transition-all duration-300">
              <span className="text-3xl drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">🎓</span>
            </div>

            <div className="min-w-0">
              <p className="text-[8px] lg:text-[9px] font-bold text-blue-500 uppercase tracking-[0.25em] mb-1">
                Academic Profile
              </p>
              <h3 className="text-sm lg:text-lg font-semibold text-white ">
                B.Sc. in Computer Science & Engineering
              </h3>
            </div>
          </div>

          {/* Premium Blue Arrow Button */}
           {/* Glassmorphism Arrow Button */}
                    <motion.div 
                                         whileHover={{ scale: 1.1, rotate: 10 }}
                                         className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-blue-950/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg group-hover:bg-blue-700  transition-colors duration-300 mb-1"
                                       >
                                         <FiArrowUpRight className="text-white w-5 h-5 md:w-6 md:h-6" />
                                       </motion.div>
        </div>

        {/* Bottom Section: Details & Metadata */}
        <div className="flex items-end justify-between border-t border-white/5 pt-3">
          <div className="space-y-1">
            <p className="text-[10px] lg:text-xs font-medium text-gray-200 flex items-center gap-1.5  ">
              Bangladesh University of Business and Technology
              <span className="text-blue-500 font-medium">(BUBT)</span>
            </p>
            <div className="flex items-center gap-2 text-gray-500">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 animate-pulse"></div>
              <span className="text-[9px] lg:text-[10px] font-bold uppercase tracking-widest">
                Jan 2022 — Dec 2025
              </span>
            </div>
          </div>

          
        </div>

      </div>
    </BentoCard>
  );
};

export default EducationCard;