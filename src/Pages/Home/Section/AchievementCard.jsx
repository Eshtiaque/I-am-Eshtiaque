import React from 'react';
import { motion } from 'framer-motion';
import { FaAward } from 'react-icons/fa';
import BentoCard from '../../../Components/ui/BentoCard';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';


const AchievementCard = ({ delay, className }) => {
  const certificates = [
    {
      id: 1,
      type: "title",
      title: "Certificate",
      title2: "cations",
      subtitle: "Professional Credentials",
      colSpan: "col-span-2",
      rowSpan: "row-span-2"
    },
    { id: 2, type: "image", src: "/certificate/Screenshot 2026-02-25 145731.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
    { id: 3, type: "image", src: "/certificate/Screenshot 2026-02-25 145756.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
    { id: 4, type: "image", src: "/certificate/Screenshot 2026-02-25 145820.png", colSpan: "col-span-1", rowSpan: "row-span-2" },
    { id: 5, src: "/certificate/Screenshot 2026-02-25 145841.png", colSpan: "col-span-2", rowSpan: "row-span-1" },
    { id: 6, src: "/certificate/Screenshot 2026-02-25 145900.png", colSpan: "col-span-2", rowSpan: "row-span-1" },
  ];

  return (
    <BentoCard
      delay={delay}
      className={`md:col-span-1 md:row-span-2 relative overflow-hidden  border-none !p-0 flex flex-col group ${className}`}
    >
      <div className="flex-1 w-full h-full">
        <div className="grid grid-cols-3 gap-[5px] w-full h-full ">
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={cert.type === 'image' ? {
                scale: 1.05,
                zIndex: 40,
                transition: { duration: 0.3 }
              } : {}}
              className={`${cert.colSpan} ${cert.rowSpan} relative overflow-hidden group/item`}
            >
              {cert.type === 'title' ? (
  <div className="w-full h-full  flex flex-col justify-center items-center pb-2 md:pb-6 ps-4 mt-2 md:ps-2 relative overflow-hidden">

    <div className="absolute inset-0 opacity-10 pointer-events-none"
      style={{ backgroundImage: 'radial-gradient(#4f46e5 0.5px, transparent 0.5px)', backgroundSize: '10px 10px' }} />

    <div className="relative z-10">
      <h3 className="text-[22px] sm:text-[24px] md:text-[20px] font-black uppercase tracking-tighter leading-[0.9] flex flex-col">
        <span className="text-gray-400 text-[16px] md:text-[10px] tracking-[0.3em] mb-2 md:mb-1">
          Verified
        </span>

        <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400 drop-shadow-[0_0_15px_rgba(249,115,22,0.8)]">
          Certificates
        </span>

        <span className="text-gray-400 opacity-80 mt-1">
          & Accolades
        </span>
      </h3>

      <div className="mt-5 md:mt-4 w-24 md:w-16 h-[3px] bg-gradient-to-r from-orange-600 to-transparent rounded-full shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
      
      <Link to={"/achievements"}>
            <div className="absolute lg:top-14 md:top-14 top-[76px] right-3 z-20 text-gray-400 group-hover:text-white transition-all duration-300">
              <FiArrowUpRight size={24} />
            </div>
            </Link>
    </div>

    {/* Corner Gradient Glow */}
    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-600/10 blur-[40px] rounded-full" />
  </div>
) : (
                <div className="w-full h-full relative">
                  <img
                    src={cert.src}
                    alt="Certification"
                    className="w-full h-full object-cover opacity-80 group-hover/item:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-white/5 opacity-0 group-hover/item:opacity-100 transition-opacity pointer-events-none" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </BentoCard>
  );
};

export default AchievementCard;