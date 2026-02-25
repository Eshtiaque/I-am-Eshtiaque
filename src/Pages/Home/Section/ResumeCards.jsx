import React from 'react';
import { FiDownload } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';

const ResumeCards = ({ delay, className }) => {
  return (
    <div className={`md:col-span-1 md:row-span-1 grid grid-rows-2 gap-3 md:gap-4 ${className}`}>

      {/* ১. Web Resume Button */}
      <BentoCard
        delay={delay}
        className="relative overflow-hidden group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 md:p-4 flex items-center justify-between hover:bg-white/[0.06] transition-all duration-300 cursor-pointer"
      >
        <div className="flex flex-col">
          {/* mobile text-[10px], laptop md:text-[8px] */}
          <span className="lg:text-[8px] md:text-[8px] text-[16px] font-black text-blue-500 uppercase tracking-widest mb-1.5 md:mb-1">Portfolio</span>
          {/* mobile text-[15px], laptop md:text-[11px] */}
          <h3 className="text-[24px] md:text-[11px] lg:text-sm font-semibold text-white tracking-tight leading-none">MERN Resume</h3>
        </div>

        {/* Download Icon Box - mobile h-10 w-10, laptop md:h-8 md:w-8 */}
        <div className="h-12 w-24 md:h-10 md:w-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
          <FiDownload className="text-base md:text-sm" />
        </div>

        {/* Subtle Background Glow */}
        <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-blue-500/10 blur-xl rounded-full group-hover:bg-blue-500/20 transition-all duration-500" />
      </BentoCard>

      {/* ২. AI & ML Resume Button */}
      <BentoCard
        delay={delay + 0.05}
        className="relative overflow-hidden group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-5 md:p-4 flex items-center justify-between hover:bg-white/[0.06] transition-all duration-300 cursor-pointer"
      >
        
        <div className="flex flex-col">
          <span className="lg:text-[8px] md:text-[8px] font-black text-purple-500 uppercase tracking-widest mb-1.5 md:mb-1">Specialized</span>
          <h3 className="text-[24px] md:text-[11px] lg:text-sm font-semibold text-white tracking-tight leading-none">AI & ML Resume</h3>
        </div>

        {/* Download Icon Box */}
        <div className="h-12 w-24 md:h-10 md:w-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
          <FiDownload className="text-base md:text-sm" />
        </div>
        

        {/* Subtle Background Glow */}
        <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-purple-500/10 blur-xl rounded-full group-hover:bg-purple-500/20 transition-all duration-500" />
      </BentoCard>

    </div>
  );
};

export default ResumeCards;