import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';
import { Link } from 'react-router-dom';

const ClubCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`relative overflow-hidden bg-gradient-to-br pt-8 from-[#083344] via-[#050505] to-black border-none p-4 flex flex-col justify-center group cursor-pointer ${className}`}
    >

      {/* --- Top Right Arrow --- */}
      <Link to={"/achievements"}>
      <div className="absolute top-3 right-3 z-20 text-cyan-400 group-hover:text-white transition-all duration-300">
        <FiArrowUpRight size={24} />
      </div>
      </Link>
      

      {/* --- Top 2 Static Lines --- */}
      <div className="relative z-10 flex flex-col gap-1 mb-6">
        {/* Line 1: Role */}
        <h3 className="text-[12px] font-semibold text-white uppercase tracking-tighter leading-tight">
          Backend Coordinator
        </h3>

        {/* Line 2: Committee */}
        <p className="text-[8px] font-bold text-cyan-500 uppercase tracking-[0.2em]">
          Web & IT Committee
        </p>
      </div>


      <div className="absolute bottom-1 left-0 w-full overflow-hidden whitespace-nowrap z-10 py-1">
        <motion.div
          animate={{ x: [0, -800] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="inline-block"
        >
          <p className="text-[12px] font-medium text-gray-400/80 uppercase tracking-tight leading-snug">
            IEEE Computer Society Bangladesh Chapter &nbsp;&nbsp;—&nbsp;&nbsp;
            IEEE Computer Society Bangladesh Chapter &nbsp;&nbsp;—&nbsp;&nbsp;
            IEEE Computer Society Bangladesh Chapter &nbsp;&nbsp;—&nbsp;&nbsp;
            IEEE Computer Society Bangladesh Chapter &nbsp;&nbsp;—&nbsp;&nbsp;
          </p>
        </motion.div>
      </div>

      {/* Background Subtle Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.1),transparent_70%)] pointer-events-none" />
    </BentoCard>
  );
};

export default ClubCard;