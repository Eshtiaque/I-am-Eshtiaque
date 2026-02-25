import React from 'react';
import Marquee from "react-fast-marquee";
import { motion } from 'framer-motion';

import { FaPython, FaReact, FaNodeJs } from "react-icons/fa";
import { FiArrowUpRight } from 'react-icons/fi';

import { 
  SiTensorflow, SiPytorch, SiMongodb, SiExpress, 
  SiTailwindcss, SiJavascript, SiScikitlearn, SiPandas, SiNumpy,
  SiHtml5, SiCss3, SiFirebase, SiGit, SiGithub, 
  SiFigma, SiPostman, SiVercel, SiStreamlit
} from "react-icons/si";
import BentoCard from '../../../components/ui/BentoCard';

const ICON_SIZE = 36; 

const allSkills = [
  // Programming & ML
  { name: 'Python', icon: <FaPython size={ICON_SIZE} color="#3b82f6" /> },
  { name: 'TensorFlow', icon: <SiTensorflow size={ICON_SIZE} color="#f97316" /> },
  { name: 'PyTorch', icon: <SiPytorch size={ICON_SIZE} color="#ef4444" /> },
  { name: 'Scikit-Learn', icon: <SiScikitlearn size={ICON_SIZE} color="#fb923c" /> },
  { name: 'Pandas', icon: <SiPandas size={ICON_SIZE} color="#818cf8" /> },
  { name: 'NumPy', icon: <SiNumpy size={ICON_SIZE} color="#06b6d4" /> },
  { name: 'Streamlit', icon: <SiStreamlit size={ICON_SIZE} color="#FF4B4B" /> },

  // Web Development (MERN & Core)
  { name: 'React', icon: <FaReact size={ICON_SIZE} color="#22d3ee" /> },
  { name: 'Node.js', icon: <FaNodeJs size={ICON_SIZE} color="#22c55e" /> },
  { name: 'Express', icon: <SiExpress size={ICON_SIZE} color="#d1d5db" /> },
  { name: 'MongoDB', icon: <SiMongodb size={ICON_SIZE} color="#4ade80" /> },
  { name: 'JavaScript', icon: <SiJavascript size={ICON_SIZE} color="#facc15" /> },
  { name: 'Tailwind', icon: <SiTailwindcss size={ICON_SIZE} color="#2dd4bf" /> },
  { name: 'HTML5', icon: <SiHtml5 size={ICON_SIZE} color="#E34F26" /> },
  { name: 'CSS3', icon: <SiCss3 size={ICON_SIZE} color="#1572B6" /> },

  // Tools & Platforms
  { name: 'Git', icon: <SiGit size={ICON_SIZE} color="#F05032" /> },
  { name: 'GitHub', icon: <SiGithub size={ICON_SIZE} color="#ffffff" /> },
  { name: 'Firebase', icon: <SiFirebase size={ICON_SIZE} color="#FFCA28" /> },
  { name: 'Vercel', icon: <SiVercel size={ICON_SIZE} color="#ffffff" /> },
  { name: 'Figma', icon: <SiFigma size={ICON_SIZE} color="#F24E1E" /> },
  { name: 'Postman', icon: <SiPostman size={ICON_SIZE} color="#FF6C37" /> },
];

const Skill = ({ delay, className }) => {
  return (
    <BentoCard 
      delay={delay} 
      className={`bg-gradient-to-br from-[#161622] via-[#111111] to-[#0a0a0a] p-3 lg:p-4 flex flex-col justify-between border border-gray-800/60 shadow-xl group overflow-hidden ${className}`}
    >
      
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-sm lg:text-lg font-bold text-gray-100">My Tech Stack</h3>
          <p className="text-[9px] lg:text-[10px] text-gray-400 mt-0.5">Specialized in ML/AI & Web 🚀</p>
        </div>
        {/* Glassmorphism Arrow Button */}
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gray-950/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg group-hover:bg-gray-700  transition-colors duration-300 mb-1"
                    >
                      <FiArrowUpRight className="text-white w-5 h-5 md:w-6 md:h-6" />
                    </motion.div>
      </div>

      {/* Inner Container - Edge to Edge Design */}
<div className="bg-gradient-to-r from-[#050505] via-[#151515] to-[#050505] border border-l-0 border-white/5 rounded-l-2xl rounded-r-none py-3 flex items-center overflow-hidden shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] flex-1 relative min-h-[40px] -mr-3 lg:-mr-4">        
        <Marquee 
          speed={40} 
          direction="left" 
          gradient={true} 
          gradientColor="#050505" 
          gradientWidth={40}
          pauseOnHover={true}
          className="overflow-y-visible"
        >
          {allSkills.map((skill, index) => (
            <div key={index} title={skill.name} className="flex flex-col items-center justify-center mx-1 md:mx-3 hover:scale-110 transition-transform cursor-pointer">
              <div className="drop-shadow-[0_5px_15px_rgba(255,255,255,0.1)]">
                {skill.icon}
              </div>
            </div>
          ))}
        </Marquee>

      </div>
      
    </BentoCard>
  );
};

export default Skill;