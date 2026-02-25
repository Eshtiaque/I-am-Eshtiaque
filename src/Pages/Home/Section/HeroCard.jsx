import React from 'react';
import { motion } from 'framer-motion';
import BentoCard from '../../../Components/ui/BentoCard';

const HeroCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-2 hover:border-orange-400  md:row-span-2 relative overflow-hidden bg-[#030303] border border-white/[0.05] p-6 lg:p-8 flex flex-col justify-between ${className}`}
    >
      {/* Premium Radial Gradient -  */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-orange-600/40 blur-[40px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-orange-600/5 blur-[1px] rounded-full pointer-events-none" />

      <nav className="relative z-10 flex justify-between  items-center w-full mb-12">
        <div className="flex items-center gap-1">
  <span 
    style={{ fontFamily: "'Dancing Script', cursive" }} 
    className="text-white text-2xl md:text-3xl font-bold tracking-normal italic drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
  >
    Eshtiaque
  </span>
  <span className="text-gray-500 font-light text-xl ml-1">|</span>
</div>

        <div className="flex items-center gap-3 md:gap-6 lg:gap-10">
  <ul className="flex items-center gap-4 md:gap-6">
    <li className="hidden md:block">
      <a href="/" className="text-[12px] text-white/90 hover:text-purple-400 font-medium transition-colors">
        Home
      </a>
    </li>
    
    <li>
      <a href="/about" className="text-[11px] md:text-[12px] text-white/50 hover:text-white transition-colors">
        About
      </a>
    </li>
  </ul>

  <a
    href="mailto:est.ahmed111@gmail.com"
    className="px-4 py-1.5 md:px-5 md:py-2 bg-white text-black hover:bg-purple-500 hover:text-white transition-all rounded-full text-[10px] md:text-[11px] font-bold shadow-lg shadow-white/5 whitespace-nowrap"
  >
    Hire Me
  </a>
</div>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[10px] lg:text-[11px] text-white/50 font-bold uppercase tracking-[0.4em] mb-3 block">
            Hello, I'm
          </span>

          <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tighter leading-tight">
            Eshtiaque Ahmed
          </h1>

          <div className="mt-4 flex flex-col gap-2">
            <h2 className="text-sm lg:text-lg text-white/70 font-normal tracking-wide">
              AI/ML Enthusiast <span className="text-white/20 mx-2">/</span> MERN Developer
            </h2>

            <p className="text-[12px] lg:text-sm text-white/60 max-w-sm leading-relaxed mt-2 font-normal">
              Final-year CSE student. Passionate about solving real-world problems combining Machine Learning and modern Web Technologies.
            </p>
          </div>
        </motion.div>
      </div>

      {/* <div className="relative z-10 mt-6 flex items-center gap-2">
         <span className="w-8 h-[1px] bg-white/10"></span>
         <span className="text-[9px] text-white/20 font-bold uppercase tracking-[0.2em]">Based in Bangladesh</span>
      </div> */}
    </BentoCard>
  );
};

export default HeroCard;