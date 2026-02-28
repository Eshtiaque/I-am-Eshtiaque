import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaKaggle, FaMediumM } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../Components/ui/BentoCard';

const ConnectCard = ({ delay, className }) => {
  const socials = [
    {
      type: 'image',
      src: '/linkedin.png', 
      link: "https://www.linkedin.com/in/eshtiaque-ahmed/",
      label: "LinkedIn"
    },
    {
      type: 'icon',
      icon: <FaGithub />,
      link: "https://github.com/Eshtiaque",
      color: "text-white"
    },
    {
      type: 'icon',
      icon: <FaKaggle />,
      link: "https://www.kaggle.com/eshtiaqueahmed",
      color: "text-[#20BEFF]"
    },
    {
      type: 'image',
      src: '/gmail.png',
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=est.ahmed111@gmail.com",
      label: "Gmail"
    },
    {
      type: 'arrow',
      icon: <FiArrowUpRight />,
      link: "/Connect", 
    },
    {
      type: 'icon',
      icon: <FaMediumM />,
      link: "https://medium.com/@est.ahmed111",
      color: "text-white"
    },
  ];

  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-1 md:row-span-1 relative overflow-hidden bg-[#050505] border-none p-5 flex flex-col justify-between group ${className}`}
    >
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/5 blur-[60px] rounded-full pointer-events-none" />

      {/* Header: Network Text + Right Side Dots */}
      <div className="relative z-10 flex justify-between items-center pointer-events-none">
        <span className="text-[7px] font-black text-gray-600 uppercase tracking-[0.4em]">Network</span>
        <div className="flex gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]" />
          <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]" />
        </div>
      </div>

      {/* Icons Grid (3x2) */}
      {/* Icons Grid (3x2) */}
      <div className="relative z-50 grid grid-cols-3 gap-y-6 gap-x-2 mt-auto pb-2">
        {socials.map((social, index) => {
          // চেক করছি এটা মেইল বা অ্যারো কি না
          const isInternalOrMail = social.type === 'arrow' || social.link.startsWith('mailto:');

          return (
            <motion.a
              key={index}
              href={social.link}
              // 🔥 সোজাসাপ্টা লজিক: মেইল/অ্যারো হলে undefined (কোনো টার্গেট থাকবে না), নাহলে _blank 🔥
              target={isInternalOrMail ? undefined : "_blank"}
              rel={isInternalOrMail ? undefined : "noopener noreferrer"}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + (index * 0.05) }}
              whileHover={{ scale: 1.15, y: -3 }}
              // 🔥 z-[100] এবং cursor-pointer অ্যাড করা হয়েছে যাতে ক্লিক ১০০% ক্যাচ করে 🔥
              className="relative z-[100] flex items-center justify-center group/item cursor-pointer"
            >
              {social.type === 'image' ? (
                <div className="h-9 w-9 rounded-lg p-1.5 flex items-center justify-center shadow-lg transition-transform pointer-events-none">
                  <img
                    src={social.src}
                    alt={social.label}
                    className="w-full h-full object-contain filter drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]"
                  />
                </div>
              ) : social.type === 'icon' ? (
                <div className={`h-9 w-9 flex items-center justify-center text-2xl lg:text-3xl ${social.color} transition-all drop-shadow-[0_0_0px_currentColor] pointer-events-none`}>
                  {social.icon}
                </div>
              ) : (
                <div className="h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-xl text-gray-400 group-hover/item:bg-white/[0.08] group-hover/item:text-white group-hover/item:border-white/30 transition-all shadow-[0_0_15px_rgba(255,255,255,0.02)] group-hover/item:shadow-[0_0_20px_rgba(255,255,255,0.1)] pointer-events-none">
                  <span className="group-hover/item:rotate-45 transition-transform duration-300">
                    {social.icon}
                  </span>
                </div>
              )}
            </motion.a>
          );
        })}
      </div>

      {/* Hover Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
    </BentoCard>
  );
};

export default ConnectCard;