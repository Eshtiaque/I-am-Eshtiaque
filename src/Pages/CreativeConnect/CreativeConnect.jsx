import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaKaggle, FaMediumM, FaTwitter } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import Navbar from '../../Components/shared/Navbar';

export default function CreativeConnect() {
  const cardsData = [
    { name: "LinkedIn", icon: <FaLinkedinIn />, color: "text-[#0A66C2]", img: "/social/Screenshot 2026-02-28 013226.png", link: "#" },
    { name: "GitHub", icon: <FaGithub />, color: "text-white", img: "/social/image.png", link: "#" },
    { name: "Gmail", icon: <SiGmail />, color: "text-[#EA4335]", img: "/social/Screenshot 2026-02-28 012729.png", link: "mailto:est.ahmed111@gmail.com" },
    { name: "Kaggle", icon: <FaKaggle />, color: "text-[#20BEFF]", img: "/social/Screenshot 2026-02-28 013520.png", link: "#" },
    { name: "Medium", icon: <FaMediumM />, color: "text-white", img: "/social/miduem.png", link: "#" },
    { name: "Twitter / X", icon: <FaTwitter />, color: "text-[#1DA1F2]", img: "/social/x.png", link: "#" }
  ];

  return (
    <div className="relative h-[100dvh] w-full bg-[#030005] text-white overflow-hidden font-sans flex flex-col">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] pointer-events-none" />

      {/* ── 1. Navbar ── */}
      <div className="relative z-50 w-full flex justify-center pt-6 px-10 shrink-0">
        <Navbar />
      </div>

      {/* ── 2. Back Button ── */}
      <div className="relative z-50 px-6 md:px-12 mt-8 shrink-0">
        <motion.button 
          whileHover={{ x: -3 }}
          className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-all backdrop-blur-md"
        >
          <FiArrowLeft /> <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
        </motion.button>
      </div>

      {/* ── 3. Horizontal Image Gallery ── */}
      <div className="flex-1 flex items-center min-h-0 relative z-30 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing">
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-6 px-6 md:px-12"
        >
          {cardsData.map((card, index) => (
            <motion.a
              key={index}
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -10 }}
              className="relative shrink-0 w-[80vw] md:w-[450px] h-[55vh] md:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl group"
            >
              {/* Image - একদম ক্লিয়ার */}
              <img 
                src={card.img} 
                alt={card.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-700" 
              />
              
              {/* Bottom Glass Info Bar */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/40 backdrop-blur-xl border-t border-white/10 flex justify-between items-center translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="flex items-center gap-4">
                  <div className={`text-3xl ${card.color}`}>{card.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold leading-none">{card.name}</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Visit Profile</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <FiArrowUpRight />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 w-full text-center text-[10px] text-gray-500 uppercase tracking-[0.5em] animate-pulse">
        Scroll horizontally to explore
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}