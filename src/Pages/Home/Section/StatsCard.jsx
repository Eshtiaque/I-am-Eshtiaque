import React from 'react';
import BentoCard from '../../../components/ui/BentoCard';

const StatsCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-1 md:row-span-1 relative overflow-hidden bg-[#020404] border border-white/[0.08] p-4 flex flex-col justify-center group ${className}`}
    >
      {/* --- Ambient Background Glows --- */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 blur-[45px] rounded-full pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-700" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/10 blur-[45px] rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-all duration-700" />

      {/* --- Main Content Grid --- */}
      <div className="relative z-10 space-y-5">
        
        {/* Row 1: Projects (Text Left, Number Right) */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.03] pb-4">
          <div className="flex flex-col">
            <span className="text-[7px] font-black text-cyan-500 uppercase tracking-widest mb-0.5">Completed</span>
            <p className="text-[10px] font-bold text-gray-400 uppercase leading-none">Projects</p>
          </div>
          <h4 className="text-4xl lg:text-5xl font-black text-white tracking-tighter leading-none group-hover:text-cyan-400 transition-colors duration-500">
            25<span className="text-cyan-500/50 text-2xl">+</span>
          </h4>
        </div>

        {/* Row 2: Experience (Number Left, Text Right - For Balance) */}
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-4xl lg:text-5xl font-black text-white tracking-tighter leading-none group-hover:text-emerald-400 transition-colors duration-500">
            2<span className="text-emerald-500/50 text-2xl">+</span>
          </h4>
          <div className="flex flex-col text-right">
            <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest mb-0.5">Professional</span>
            <p className="text-[10px] font-bold text-gray-400 uppercase leading-none">Years Exp.</p>
          </div>
        </div>

      </div>

      {/* Glossy Scan Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
    </BentoCard>
  );
};

export default StatsCard;