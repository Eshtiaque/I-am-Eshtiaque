import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import { FaPython, FaReact, FaNodeJs, FaLinux } from "react-icons/fa";
import {
  SiTensorflow, SiPytorch, SiMongodb, SiExpress,
  SiTailwindcss, SiJavascript, SiScikitlearn, SiPandas, SiNumpy,
  SiFirebase, SiGit, SiGithub, SiFigma, SiPostman, SiVercel, SiStreamlit, SiDocker,
  SiHtml5, SiCss3, SiOverleaf 
} from "react-icons/si";
import Navbar from '../../Components/shared/Navbar'; 

const SkillsPage = () => {

  // ── 1. Web Stack Skills (HTML & CSS Added) ──
  const webSkills = [
    { icon: <FaReact />,       color: '#0ea5e9', name: 'React'      },
    { icon: <FaNodeJs />,      color: '#22c55e', name: 'Node.js'    },
    { icon: <SiExpress />,     color: '#d1d5db', name: 'Express'    },
    { icon: <SiMongodb />,     color: '#22c55e', name: 'MongoDB'    },
    { icon: <SiJavascript />,  color: '#eab308', name: 'JavaScript' },
    { icon: <SiTailwindcss />, color: '#14b8a6', name: 'Tailwind'   },
    { icon: <SiHtml5 />,       color: '#e34f26', name: 'HTML5'      },
    { icon: <SiCss3 />,        color: '#1572b6', name: 'CSS3'       },
  ];

  // ── 2. AI/ML & Core Skills ──
  const aiSkills = [
    { icon: <FaPython />,      color: '#3b82f6', name: 'Python'     },
    { icon: <SiTensorflow />,  color: '#f97316', name: 'TensorFlow' },
    { icon: <SiPytorch />,     color: '#ef4444', name: 'PyTorch'    },
    { icon: <SiScikitlearn />, color: '#fb923c', name: 'Scikit-Learn'},
    { icon: <SiPandas />,      color: '#818cf8', name: 'Pandas'     },
    { icon: <SiNumpy />,       color: '#06b6d4', name: 'NumPy'      },
    { icon: <FaLinux />,       color: '#facc15', name: 'Linux'      },
    { icon: <SiStreamlit />,   color: '#ef4444', name: 'Streamlit'  },
  ];

  // ── 3. Tools (n8n as Image added, all in one line) ──
  const tools = [
    { icon: <SiGithub size={32} />,   color: '#e2e8f0', name: 'GitHub'   },
    { icon: <SiGit size={32} />,      color: '#f05032', name: 'Git'      },
    { icon: <SiDocker size={32} />,   color: '#2496ed', name: 'Docker'   },
    { icon: <SiFigma size={32} />,    color: '#f24e1e', name: 'Figma'    },
    { icon: <SiPostman size={32} />,  color: '#ff6c37', name: 'Postman'  },
    { icon: <SiFirebase size={32} />, color: '#ffca28', name: 'Firebase' },
    { icon: <SiVercel size={32} />,   color: '#ffffff', name: 'Vercel'   },
    { icon: <img src="/nnn.png" alt="n8n" className="w-[32px] h-[32px] object-contain" />, 
      color: '#ea4b71', 
      name: 'n8n' 
    },
    { icon: <SiOverleaf  size={32} />,   color: 'green', name: 'Overleaf'   },
  ];

  // ── 4. Soft Skills ──
  const softSkills = [
    { label: 'Team Lead',         color: '#a78bfa' },
    { label: 'Agile',             color: '#818cf8' },
    { label: 'Problem Solving',   color: '#c084fc' },
    { label: 'Creativity',        color: '#c084fc' },
    { label: 'Decision Making',   color: '#a78bfa' },
    { label: 'Critical Thinking', color: '#a78bfa' },
    { label: 'Adaptability',      color: '#818cf8' },
    { label: 'Communication',     color: '#c084fc' },
    { label: 'Time Management',   color: '#a78bfa' },
    { label: 'Collaboration',     color: '#818cf8' },
    { label: 'Leadership',        color: '#a78bfa' },
    { label: 'Work Ethic',        color: '#818cf8' },
    { label: 'Research Mindset',  color: '#c084fc' },
    { label: '...',           color: '#a78bfa' },
  ];

  // ── Floating Text Items for Marquee ──
  const floatingItems = [
    { text: "Machine Learning", icon: "🧠" },
    { text: "Deep Learning",    icon: "⚡" },
    { text: "Computer Vision",  icon: "👁️" },
    { text: "Federated Learning",icon: "🌐" },
    { text: "Digital Twin",     icon: "👯" },
    { text: "Frontend Dev",     icon: "✨" },
    { text: "Data Structures",  icon: "🏗️" },
    { text: "Generative AI",    icon: "💬" },
    { text: "Backend Systems",  icon: "⚙️" },
    { text: "MERN Stack",       icon: "🍃" },
    { text: "Automation",       icon: "🚀" },
    { text: "Problem Solving",  icon: "🧩" },
  ];

  // ── Reusable Vertical Timeline Component ──
  const VerticalTimeline = ({ title, items, delayOffset }) => (
    <div className="relative flex flex-col h-full w-full justify-end">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delayOffset }} 
                className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-gray-500 mb-5 pl-2">
        {title}
      </motion.p>
      
      <div className="relative flex flex-col gap-5 lg:gap-5">
        
        <div className="absolute left-[21px] top-[10px] bottom-[10px] w-[2px] bg-gradient-to-b from-purple-500/50 via-indigo-500/30 to-transparent z-0" />
        
        {items.map((skill, i) => (
          <motion.div key={i} 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: delayOffset + (i * 0.08), type: 'spring' }}
            className="flex items-center gap-5 relative z-10 group cursor-default"
          >
            <div className="w-[44px] h-[44px] rounded-full bg-[#050014] border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg shrink-0"
                 style={{ borderColor: 'rgba(255,255,255,0.1)' }}
                 onMouseEnter={e => { e.currentTarget.style.borderColor = skill.color; e.currentTarget.style.boxShadow = `0 0 15px ${skill.color}60`; }}
                 onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {React.cloneElement(skill.icon, { size: 24, color: skill.color })}
            </div>
            
            <span className="text-base md:text-sm font-thin text-gray-300 group-hover:text-white transition-colors tracking-wide whitespace-nowrap">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    // মোবাইলে স্ক্রল হবে (overflow-y-auto), ল্যাপটপে স্ক্রল বন্ধ (md:overflow-hidden)
    <div className="min-h-screen md:h-screen w-full overflow-x-hidden overflow-y-auto md:overflow-hidden text-white relative flex flex-col bg-[#050014] font-sans">

      {/* ── Custom Styles for Scrolling Marquee ── */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll-down {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0%); }
        }
        .animate-scroll-down {
          animation: scroll-down 35s linear infinite;
        }
      `}} />

      {/* ── Background Glows ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[25%] w-[500px] h-[500px] rounded-full blur-[150px] bg-indigo-900/30 mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full blur-[150px] bg-purple-900/20 mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* ── Navbar ── */}
      <div className="relative z-50 pt-16 shrink-0">
        <Navbar theme="purple" />
      </div>

      {/* ── MAIN LAYOUT (Mobile: Stacked, Desktop: 3 Columns) ── */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 gap-10 md:gap-8 px-6 lg:px-12 pt-6 pb-12 md:pb-8">
        
        {/* ========================================================
            COLUMN 1: Back Button & Text Marquee (Col-span 3)
        ======================================================== */}
        <div className="flex flex-col h-[300px] md:h-full md:col-span-3 order-3 md:order-1 mt-8 md:mt-0">
          
          <motion.a href="/" 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 group mb-4 w-fit shrink-0 z-20">
            <div className="lg:block md:block hidden p-2.5 rounded-full bg-white/[0.03] border border-white/10 group-hover:bg-purple-500/20 group-hover:border-purple-500/40 group-hover:scale-110 transition-all duration-300">
              <FiArrowLeft size={16} className="text-gray-400 group-hover:text-purple-300 transition-colors " />
            </div>
            <span className="tracking-[0.2em] uppercase text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors lg:block md:block hidden">Back</span>
          </motion.a>

          {/* Floating Text Marquee */}
          <div className="flex-1 min-h-0 relative overflow-hidden" 
               style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}
               >
            <div className="absolute top-0 left-0 w-full animate-scroll-down flex flex-col">
              {[...Array(2)].map((_, loopIndex) => (
                <div key={loopIndex} className="flex flex-col gap-6 pb-6">
                  {floatingItems.map((item, idx) => {
                    const alignClass = idx % 3 === 0 ? 'self-start ml-2' : idx % 3 === 1 ? 'self-center' : 'self-end mr-2';
                    const glowColor = idx % 2 === 0 ? 'rgba(168,85,247,0.15)' : 'rgba(99,102,241,0.15)';
                    const borderColor = idx % 2 === 0 ? 'rgba(168,85,247,0.3)' : 'rgba(99,102,241,0.3)';

                    return (
                      <div key={idx} 
                        className={`flex items-center gap-3 px-4 py-0.5 rounded-full w-fit ${alignClass}`}
                        // style={{ background: 'rgba(255,255,255,0.02)', borderColor: borderColor, boxShadow: `0 0 15px ${glowColor}` }}
                      >
                        <span className="text-[10px] lg:text-[11px] font-bold tracking-[0.2em] text-gray-300 uppercase">{item.text}</span>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ========================================================
            COLUMN 2: The Two Timelines (Col-span 5)
        ======================================================== */}
        <div className="flex flex-col h-full md:col-span-5 md:justify-end pb-4 px-0 md:px-2 lg:px-6 order-4 md:order-2">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-6 w-full h-full pt-4">
            
            {/* Web Stack */}
            <div className="flex flex-col h-full justify-center">
              <VerticalTimeline title="Web Stack" items={webSkills} delayOffset={0.2} />
            </div>

            {/* AI Stack */}
            <div className="flex flex-col h-full justify-end">
              <VerticalTimeline title="AI & Data Stack" items={aiSkills} delayOffset={0.4} />
            </div>
            
          </div>
        </div>

        {/* ========================================================
            COLUMN 3: Arsenal Text + Tools + Soft Skills (Col-span 4)
        ======================================================== */}
        <div className="flex flex-col h-full md:col-span-4 justify-between pb-4 order-1 md:order-3 gap-12 md:gap-0">
          
          {/* 1. Stylish Title (Top Right) */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="shrink-0 text-right mt-2"
          >
            <p className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] text-purple-400 mb-2 flex items-center justify-end gap-2">
              <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-pulse"></span>
              Capabilities
            </p>
            <h2 className="text-6xl lg:text-[85px] font-black leading-[0.8] drop-shadow-2xl">
              <span className="text-white uppercase tracking-tighter mr-2">My </span>
              <br/>
              <span 
                style={{ fontFamily: "'Dancing Script', 'Caveat', cursive" }} 
                className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 pr-4 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)] text-[90px] lg:text-[140px]"
              >
                Arsenal
              </span>
            </h2>
          </motion.div>

          {/* 2. Tools (Middle - Right Aligned, SINGLE LINE) */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="shrink-0 my-auto text-right w-full flex flex-col items-end"
          >
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4 pr-1">
              Favorite Tools
            </p>
            <div className="flex flex-row flex-wrap md:flex-nowrap justify-end gap-4 w-full">
              {tools.map((t, i) => (
                <div key={i} title={t.name}
                  className="transition-transform duration-300 hover:scale-125 hover:-translate-y-1 cursor-pointer shrink-0"
                  style={{ color: t.color, filter: `drop-shadow(0 5px 10px rgba(0,0,0,0.5))` }}
                  onMouseEnter={e => e.currentTarget.style.filter = `drop-shadow(0 0 12px ${t.color})`}
                  onMouseLeave={e => e.currentTarget.style.filter = `drop-shadow(0 5px 10px rgba(0,0,0,0.5))` }
                >
                  {t.icon}
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3. Soft Skills (Bottom) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="shrink-0"
          >
            <div className="backdrop-blur-xl border-none border-white/[0.08] rounded-[2rem] shadow-xl group hover:border-fuchsia-500/30 transition-colors duration-500 p-4 md:p-0">
              <div className="flex items-center gap-3 mb-4 justify-end md:justify-start">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Soft Skills</p>
              </div>
              <div className="flex flex-wrap justify-end md:justify-start gap-2.5">
                {softSkills.map((s, i) => (
                  <motion.div key={i}
                    
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                    className="px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 cursor-default"
                    style={{ background: `rgba(255,255,255,0.03)`, border: `1px solid ${s.color}40`, color: s.color }}>
                    {s.label}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
        
      </div>
    </div>
  );
};

export default SkillsPage;