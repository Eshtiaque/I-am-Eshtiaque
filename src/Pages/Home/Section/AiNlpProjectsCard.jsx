import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiArrowUpRight } from 'react-icons/fi';
import BentoCard from '../../../components/ui/BentoCard';

const AiNlpProjectsCard = ({ delay, className }) => {
  const bgImages = [
    "public/5.jpg", "public/2.jpg", "public/3.jpg", 
    "public/4.jpg", "public/5.jpg", "public/6.jpg",
  ];

  const tripleImages = [...bgImages, ...bgImages, ...bgImages];

  return (
    <BentoCard 
      delay={delay} 
      className={`relative overflow-hidden bg-[#02060d] border border-purple-900/40 hover:border-purple-400 group h-full shadow-lg cursor-pointer p-0 ${className}`}
    >
      
      <style>
        {`
          @keyframes marqueeVertical {
            0% { transform: translateY(0); }
            100% { transform: translateY(-33.33%); }
          }
          .marquee-col {
            animation: marqueeVertical var(--duration) linear infinite;
          }
          /* উল্টো দিকে ঘোরার জন্য */
          .marquee-col-reverse {
            animation: marqueeVertical var(--duration) linear infinite reverse;
          }
        `}
      </style>

      {/* --- 6 Column Animated Image Grid --- */}
      <div className="absolute inset-0 z-0 flex gap-1.5 p-1.5 opacity-80 group-hover:opacity-100 transition-opacity duration-500 w-[115%] -left-[7.5%] [mask-image:linear-gradient(to_right,transparent_0%,transparent_30%,black_70%,black_100%)]">
        
        {[0, 1, 2, 3, 4, 5].map((col) => {
          const isEven = col % 2 === 0;
          const speeds = ['8s', '11s', '9s', '12s', '7s', '10s'];
          
          return (
            <div key={col} className="flex flex-col w-1/6">
              <div 
                className={`flex flex-col gap-1.5 ${isEven ? 'marquee-col' : 'marquee-col-reverse'}`}
                style={{ '--duration': speeds[col] }}
              >
                {tripleImages.map((img, i) => (
                  <img 
                    key={i}
                    src={img} 
                    alt="AI Tech" 
                    className="w-full h-20 md:h-28 object-cover rounded-md shadow-md border border-white/5"
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Overlay Gradient (Left to Right Fade) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#02060d] via-[#02060d]/60 to-transparent pointer-events-none" />

      {/* --- Content Layout --- */}
      <div className="absolute inset-0 z-10 p-5 flex flex-col justify-between h-full">
        
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-pink-300 backdrop-blur-md">
              <FiCpu size={14} />
            </div>
            <span className="text-[9px] font-bold text-pink-300 uppercase tracking-[0.2em] drop-shadow-sm">
              Deep Learning
            </span>
          </div>

          {/* Glassmorphism Arrow Button */}
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-pink-950/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg group-hover:bg-pink-700  transition-colors duration-300 mb-1"
                    >
                      <FiArrowUpRight className="text-white w-5 h-5 md:w-6 md:h-6" />
                    </motion.div>
        </div>

        {/* Title & Description */}
        <div className="mt-auto">
          <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-tighter leading-none mb-1.5">
            Predictive <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-500">AI</span>
          </h3>
          
          <p className="text-[10px] text-gray-400 leading-tight font-medium max-w-[80%]">
            Built an NLP classification pipeline for<br /> maintenance logs using <strong className="text-pink-400/80 font-semibold">BERT & LSTM.</strong>
          </p>

          {/* Mini Tags
          <div className="mt-3 flex flex-wrap gap-1">
            {['Python', 'BERT', 'NLP'].map(tag => (
              <span key={tag} className="px-1.5 py-0.5 bg-cyan-950/40 border border-white/5 rounded text-[7px] font-bold text-cyan-200 uppercase tracking-tighter">
                {tag}
              </span>
            ))}
          </div> */}
        </div>

      </div>
    </BentoCard>
  );
};

export default AiNlpProjectsCard;