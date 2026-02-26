import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCalendar, FiAward } from 'react-icons/fi';
import Navbar from '../../Components/shared/Navbar'; 

const EducationPage = () => {

  // ── 1. Education Timeline Data (Left Column) ──
  const educationData = [
    {
      id: 1,
      level: "University",
      title: "B.Sc. in Computer Science & Engineering",
      institution: "BUBT",
      period: "Jan 2022 — Dec 2025",
      status: "Graduated",
      icon: "🎓",
      bgImage: "/istockphoto-1161035028-612x612.jpg", 
      accentColor: "#3b82f6", // Blue
      glowColor: "rgba(59,130,246,0.4)"
    },
    {
      id: 2,
      level: "College",
      title: "Higher Secondary Certificate (HSC)",
      institution: "Alamdanga Govt College ", 
      period: "2017 — 2019",
      status: "Science",
      icon: "🏛️",
      bgImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop", 
      accentColor: "#a855f7", // Purple
      glowColor: "rgba(168,85,247,0.4)"
    },
    {
      id: 3,
      level: "High School",
      title: "Secondary School Certificate (SSC)",
      institution: "Alamdanga Govt High School", 
      period: "2016 — 2017",
      status: "Science",
      icon: "🏫",
      bgImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop",
      accentColor: "#10b981", // Emerald
      glowColor: "rgba(16,185,129,0.4)"
    }
  ];

  // ── 2. Course & Certification Data (Right Column) ──
  const courseData = [
    {
      id: 1,
      level: "Specialization",
      title: "AI Engineering & ML",
      institution: "Ostad / Online Platform", 
      period: "2025",
      status: "Advanced",
      icon: "🧠",
      bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop", 
      accentColor: "#ec4899", // Pink
      glowColor: "rgba(236,72,153,0.4)"
    },
    {
      id: 2,
      level: "Bootcamp",
      title: "Web Development (Level-2)",
      institution: "Programming Hero", 
      period: "2024",
      status: "Completed",
      icon: "💻",
      bgImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop", 
      accentColor: "#f97316", // Orange
      glowColor: "rgba(249,115,22,0.4)"
    },
    {
      id: 3,
      level: "Certification",
      title: "Full-Stack Web Development (MERN)",
      institution: "Programming Hero", 
      period: "2023",
      status: "Certified",
      icon: "⚙️",
      bgImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1000&auto=format&fit=crop",
      accentColor: "#06b6d4", // Cyan
      glowColor: "rgba(6,182,212,0.4)"
    }
  ];

  // ── Reusable Timeline Component ──
  const TimelineColumn = ({ title, data, delayOffset }) => (
    <div className="flex flex-col h-full justify-center w-full">
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delayOffset }}
        className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-6 pl-2"
      >
        {title}
      </motion.p>
      
      <div className="relative flex flex-col gap-5 w-full">
        {/* Glowing Connecting Line */}
        <div className="absolute left-[23px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-white/20 via-white/10 to-transparent z-0" />
        
        {data.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: delayOffset + (i * 0.15) }}
            className="flex items-center gap-4 relative z-10 group"
          >
            {/* Timeline Node */}
            <div 
              className="w-[48px] h-[48px] shrink-0 rounded-2xl bg-[#0a0a0a] border flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
              style={{ borderColor: `${item.accentColor}50`, boxShadow: `0 0 15px ${item.glowColor}` }}
            >
              <span className="text-xl drop-shadow-md">{item.icon}</span>
            </div>

            {/* Content Card (Compact) */}
            <div 
              className="flex-1 relative overflow-hidden rounded-2xl bg-white/[0.015] border border-white/5 backdrop-blur-xl p-4 transition-all duration-300 group-hover:bg-white/[0.03] group-hover:-translate-y-1 shadow-md hover:shadow-xl"
              style={{ '--hover-color': item.accentColor }}
            >
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[var(--hover-color)] transition-colors duration-500 opacity-40 pointer-events-none z-20" />
              
              {/* Subtle Background Image on Hover */}
              <div className="absolute inset-0 z-0 flex justify-end opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                <div 
                  className="w-[60%] h-full"
                  style={{
                    backgroundImage: `url('${item.bgImage}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    maskImage: 'linear-gradient(to right, transparent, black 80%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 80%)'
                  }}
                />
              </div>

              {/* Text Info */}
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-[0.15em]" style={{ color: item.accentColor }}>
                    {item.level}
                  </span>
                  <div className="flex items-center gap-1.5 text-[9px] text-gray-500 font-semibold tracking-wider bg-white/[0.03] px-2 py-0.5 rounded-full">
                    <FiAward style={{ color: item.accentColor }} /> {item.status}
                  </div>
                </div>
                
                <h3 className="text-sm md:text-base font-bold text-white mb-1 leading-tight line-clamp-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors">
                  {item.title}
                </h3>
                
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium mt-2">
                  <span className="truncate pr-2">{item.institution}</span>
                  <div className="flex items-center gap-1.5 shrink-0 text-[10px] bg-[#050014] px-2 py-1 rounded-md border border-white/5">
                    <FiCalendar /> {item.period}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    // No-Scroll on Desktop, Scroll on Mobile
    <div className="min-h-screen md:h-screen w-full overflow-x-hidden overflow-y-auto md:overflow-hidden bg-[#030008] text-white relative flex flex-col font-sans selection:bg-blue-500/30">
      
      {/* ── Custom CSS for the Running Marquee ── */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
          width: max-content;
        }
      `}} />

      {/* ── Background Glows ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] rounded-full blur-[150px] bg-blue-900/20 mix-blend-screen" />
        <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full blur-[150px] bg-pink-900/15 mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[40%] w-[500px] h-[500px] rounded-full blur-[150px] bg-purple-900/15 mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* ── Navbar ── */}
      <div className="relative z-50 pt-6 shrink-0">
        <Navbar theme="blue" />
      </div>

      {/* ── 3 COLUMN MAIN LAYOUT ── */}
      <div className="relative z-10 w-full max-w-[1700px] mx-auto flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 gap-10 lg:gap-12 px-6 lg:px-12 pt-4 pb-20 items-center">
        
        {/* ========================================================
            COLUMN 1: Education Timeline (Left)
        ======================================================== */}
        <div className="w-full h-full md:col-span-4 lg:col-span-4 order-2 md:order-1 flex items-center">
          <TimelineColumn title="Academic Journey" data={educationData} delayOffset={0.2} />
        </div>

        {/* ========================================================
            COLUMN 2: Center Text & Title (Middle)
        ======================================================== */}
        <div className="w-full h-full md:col-span-4 lg:col-span-4 order-1 md:order-2 flex flex-col items-center justify-center text-center mt-6 md:mt-0">
          
          {/* Back Button */}
          <motion.a href="/" 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex lg:mt-0 md:mt-0 mt-4 items-center gap-3 group mb-8 md:mb-12">
            <div className="p-2.5  rounded-full bg-white/[0.03] border border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500/40 group-hover:scale-110 transition-all duration-300 shadow-lg">
              <FiArrowLeft size={16} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
            </div>
            <span className="tracking-[0.2em]  uppercase text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors">Back to Base</span>
          </motion.a>

          {/* Title Area */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#3b82f6]"></span>
              <p className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] text-blue-500 opacity-90">
                Knowledge Base
              </p>
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-pulse shadow-[0_0_10px_#ec4899]"></span>
            </div>
            
            {/* Center Massive Text */}
            <h2 className="text-5xl md:text-6xl lg:text-[80px] font-black uppercase tracking-tighter leading-[0.9] drop-shadow-2xl mb-6">
              <span className="text-white">My </span>
              <br/>
              <span 
                style={{ fontFamily: "'Dancing Script', 'Caveat', cursive", textTransform: 'capitalize' }} 
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 drop-shadow-[0_5px_15px_rgba(168,85,247,0.4)] px-4"
              >
                Journey
              </span>
            </h2>

            <p className="text-[11px] lg:text-xs text-gray-400 leading-relaxed max-w-[280px] mx-auto">
              A structured timeline blending academic foundations with specialized modern tech courses & certifications.
            </p>
          </motion.div>
        </div>

        {/* ========================================================
            COLUMN 3: Courses Timeline (Right)
        ======================================================== */}
        <div className="w-full h-full md:col-span-4 lg:col-span-4 order-3 flex items-center pb-10 md:pb-0">
          <TimelineColumn title="Courses & Certifications" data={courseData} delayOffset={0.4} />
        </div>
        
      </div>

      {/* ========================================================
          THE BOTTOM RUNNING MARQUEE LINE
      ======================================================== */}
   
      <div className="absolute bottom-0 left-0 w-full  overflow-hidden flex items-center h-[50px] z-30">
        <div className="animate-marquee flex flex-row">
          
          {[...Array(2)].map((_, loopIndex) => (
            <div key={loopIndex} className="flex items-center gap-6 px-4 whitespace-nowrap text-xs md:text-sm font-thin uppercase tracking-[0.2em] text-gray-400">
              
              <span>Continuous Learning</span>
              
              <span>Deep Learning</span>
              
              <span>Data Structures</span>
              
              <span>Generative AI</span>
              
              <span>MERN Stack Architecture</span>

              <span>Problem Solving</span>
              <span>Deep Learning</span>
              
              <span>Data Structures</span>
              
              <span>Generative AI</span>
              
              <span>MERN Stack Architecture</span>

              <span>Problem Solving</span>
              {/* <span className="text-gray-600">✦</span> */}

            </div>
          ))}
          
        </div>
      </div>

    </div>
  );
};

export default EducationPage;