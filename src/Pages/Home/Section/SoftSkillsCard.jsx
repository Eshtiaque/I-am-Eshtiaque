import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SoftSkillsCard = ({ delay, className }) => {
  const skills = [
    "Team Lead", "Agile", "Problem Solving", "Analytical",
    "Strategic Planning", "Adaptability", "Critical Thinking",
    "Collaboration", "Time Management", "Communication"
  ];

  const doubleSkills = [...skills, ...skills];

  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-2 md:row-span-1 relative overflow-hidden bg-[#050008] border border-purple-500/20 p-5 group cursor-pointer transition-all duration-500 hover:border-purple-400 ${className}`}
    >

      {/* --- Glossy Background Effects --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-purple-600/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(147,51,234,0.1),transparent)] pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full justify-between">

        {/* Top Section: Title & Icon */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="text-lg lg:text-xl font-semibold text-white group-hover:text-purple-300 transition-colors tracking-tighter">
              Soft Skills & Leadership <span className="text-purple-400">👋</span>
            </h3>
            <p className="text-[10px] text-purple-200/40 font-medium">
              Core competencies developed through leadership and AI research.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.1)]">
              <span className="text-xl">🎯</span>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-purple-950/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg group-hover:bg-purple-700  transition-colors duration-300 mb-1"
            >
              <Link to="/skills" className="text-white w-5 h-5 md:w-6 md:h-6">
              <FiArrowUpRight className="text-white w-5 h-5 md:w-6 md:h-6" />

              </Link>
            </motion.div>
          </div>
        </div>

        {/* --- The Marquee Section --- */}
        <div className="relative mt-6 flex overflow-hidden">
          <div className="flex gap-3 animate-marquee-left-to-right whitespace-nowrap">
            {doubleSkills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-1.5 text-[10px] lg:text-[11px] font-bold uppercase tracking-widest bg-purple-500/5 border border-purple-500/20 text-purple-200 rounded-full backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-purple-500/20 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* (Fade effect) */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#050008] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#050008] to-transparent z-10 pointer-events-none"></div>
        </div>

      </div>

      {/* --- Updated CSS for Left to Right --- */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee-ltr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left-to-right {
          display: flex;
          animation: marquee-ltr 30s linear infinite;
        }
        .animate-marquee-left-to-right:hover {
          animation-play-state: paused;
        }
      `}} />
    </BentoCard>
  );
};

export default SoftSkillsCard;