import React from 'react';
import { motion } from 'framer-motion';
import BentoCard from '../../../components/ui/BentoCard';

const ContactCard = ({ delay, className }) => {
  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-1 md:row-span-1 min-h-[200px] md:min-h-[200px] lg:min-h-0 lg:h-full relative overflow-hidden bg-black border-none p-0 flex items-center justify-center group cursor-pointer ${className}`}
    >
      
      {/* --- Background Image from Public Folder --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/pexels-ian-panelo-3571551.jpg" 
          alt="Background"
          className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"
        />
        {/* Glossy Gradient Overlay: Black to Green to Black */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/40 to-black pointer-events-none" />
      </div>

      {/* --- Header: Quick Contact Text --- */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
        </span>
        <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.3em]">
          Quick Contact
        </span>
      </div>

      {/* --- WhatsApp Logo from Public Folder --- */}
      <motion.a 
        href="https://wa.me/01303436227" 
        target="_blank" 
        rel="noopener noreferrer"
        initial={{ rotate: -15 }} 
        whileHover={{ rotate: 0, scale: 1.15 }}
        className="relative z-10 block"
      >
        <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        
        <img 
          src="/whatsapp.png" 
          alt="WhatsApp"
          style={{ imageRendering: 'auto' }} 
          className="relative h-20 w-20 object-contain drop-shadow-[0_0_20px_rgba(37,211,102,0.6)]"
        />
      </motion.a>

    </BentoCard>
  );
};

export default ContactCard;