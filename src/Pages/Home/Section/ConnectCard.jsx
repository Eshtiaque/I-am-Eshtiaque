import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaKaggle, FaMediumM, FaTwitter } from 'react-icons/fa';
import BentoCard from '../../../components/ui/BentoCard';

const ConnectCard = ({ delay, className }) => {
  const socials = [
    { 
      type: 'image',
      src: '/linkedin.png', // আপনার public ফোল্ডারে এই নামে ফাইলটি রাখুন
      link: "#", 
      label: "LinkedIn"
    },
    { 
      type: 'icon',
      icon: <FaGithub />, 
      link: "https://github.com/", 
      color: "text-white" 
    },
    { 
      type: 'icon',
      icon: <FaKaggle />, 
      link: "#", 
      color: "text-[#20BEFF]" 
    },
    { 
      type: 'image',
      src: '/gmail.png', 
      link: "mailto:your@email.com", 
      label: "Gmail"
    },
    { 
      type: 'icon',
      icon: <FaTwitter />, 
      link: "#", 
      color: "text-[#1DA1F2]" 
    },
    { 
      type: 'icon',
      icon: <FaMediumM />, 
      link: "#", 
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
      <div className="relative z-10 flex justify-between items-center">
        <span className="text-[7px] font-black text-gray-600 uppercase tracking-[0.4em]">Network</span>
        <div className="flex gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]" />
          <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]" />
        </div>
      </div>

      {/* Icons Grid */}
      <div className="relative z-10 grid grid-cols-3 gap-y-6 gap-x-2 my-2">
        {socials.map((social, index) => (
          <motion.a
            key={index}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + (index * 0.05) }}
            whileHover={{ scale: 1.15, y: -3 }}
            className="flex items-center justify-center"
          >
            {social.type === 'image' ? (
              <div className="h-9 w-9 rounded-lg p-1.5 flex items-center justify-center shadow-lg transition-transform">
                <img 
                  src={social.src} 
                  alt={social.label} 
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className={`h-9 w-9 flex items-center justify-center text-2xl lg:text-3xl ${social.color} transition-all`}>
                {social.icon}
              </div>
            )}
          </motion.a>
        ))}
      </div>

      {/* Footer Branding */}
      <div className="relative z-10 mt-2">
        <div className="h-[1px] w-8 bg-gradient-to-r from-cyan-500 to-transparent mb-1.5" />
        <p className="text-[10px] font-bold text-gray-500 group-hover:text-gray-300 transition-colors">
          Digital Presence
        </p>
      </div>

      {/* Hover Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
    </BentoCard>
  );
};

export default ConnectCard;