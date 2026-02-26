import React from 'react';
import {
  SiGit, SiFirebase, SiVercel,
  SiFigma, SiPostman, SiDocker, SiStreamlit
} from "react-icons/si";
import { FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';
import { Link } from 'react-router-dom';

const ICON_SIZE = 24;

const tools = [
  { name: 'Git', icon: <SiGit size={ICON_SIZE} color="#F05032" />, link: 'https://git-scm.com/' },
  { name: 'Docker', icon: <SiDocker size={ICON_SIZE} color="#2496ED" />, link: 'https://www.docker.com/' },
  { name: 'Firebase', icon: <SiFirebase size={ICON_SIZE} color="#FFCA28" />, link: 'https://firebase.google.com/' },
  { name: 'Figma', icon: <SiFigma size={ICON_SIZE} color="#F24E1E" />, link: 'https://www.figma.com/' },
  { name: 'Streamlit', icon: <SiStreamlit size={ICON_SIZE} color="#FF4B4B" />, link: 'https://streamlit.io/' },
  { name: 'Vercel', icon: <SiVercel size={ICON_SIZE} color="#ffffff" />, link: 'https://vercel.com/' },
  { name: 'Postman', icon: <SiPostman size={ICON_SIZE} color="#FF6C37" />, link: 'https://www.postman.com/' },
];

const ToolsCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-1 md:row-span-1 relative overflow-hidden bg-[#050505] border-none p-4 flex flex-col justify-between group ${className}`}
    >

      {/* --- Animated Background Shimmer --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-blue-500/5 to-transparent -translate-x-full animate-shimmer-fast" />
      </div>

      {/* Header Area */}
      <div className="relative z-10 flex justify-between items-start mb-2">
        <div className="flex flex-col">
          <h3 className="text-[7px] font-black text-gray-600 uppercase tracking-[0.4em]">Favorite Tools</h3>
        </div>
        <div className="flex gap-1 mt-1">
          <div className="w-1 h-1 rounded-full bg-blue-500 animate-pulse" />
          <div className="w-1 h-1 rounded-full bg-cyan-400" />
        </div>
      </div>

      {/* --- Grid of Icons with Floating Animation --- */}
      <div className="relative z-10 grid grid-cols-4 gap-3 flex-1 items-center py-2">
        {tools.map((tool, index) => (
          <a
            key={index}
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            title={tool.name}
            className="flex items-center justify-center aspect-square rounded-lg bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:border-blue-500/40 transition-all duration-300 group/icon shadow-lg overflow-hidden"
            style={{
              animation: `float 3s ease-in-out infinite`,
              animationDelay: `${index * 0.2}s`
            }}
          >
            <div className="group-hover/icon:scale-110 group-hover/icon:rotate-6 transition-all duration-300">
              {tool.icon}
            </div>
          </a>
        ))}

        {/* Action Button */}
        <Link to="/skills">
        <div className="flex items-center justify-center aspect-square rounded-lg bg-blue-600/10 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 cursor-pointer animate-pulse-slow">
          <FiArrowUpRight className="text-blue-400 group-hover:text-white text-base" />
        </div>
        </Link>
        
      </div>

      {/* Custom Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes shimmer-fast {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(0.95); }
        }
        .animate-shimmer-fast {
          animation: shimmer-fast 4s infinite linear;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite ease-in-out;
        }
      `}} />
    </BentoCard>
  );
};

export default ToolsCard;