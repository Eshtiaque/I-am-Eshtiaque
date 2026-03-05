import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowUpRight, FiDatabase, FiLayers, FiActivity, FiUsers } from 'react-icons/fi';
import { FaBrain, FaNetworkWired } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';
import Footer from '../../Components/shared/Footer';

export default function ResearchPage() {
  // ── ১. Core Research Focus Areas (For Marquee) ──
  const focusAreas = [
    { id: 1, title: "Deep Learning & ViT", desc: "Exploring Vision Transformers for advanced computer vision.", icon: <FaBrain /> },
    { id: 2, title: "Federated Learning", desc: "Privacy-preserving distributed AI training techniques.", icon: <FaNetworkWired /> },
    { id: 3, title: "Digital Twin Tech", desc: "Virtual replicas of physical systems for predictive analytics.", icon: <FiLayers /> },
    { id: 4, title: "NLP & Architecture", desc: "Fine-tuning large language models (LLMs) and BERT architectures.", icon: <FiDatabase /> },
  ];

  const marqueeItems = [...focusAreas, ...focusAreas, ...focusAreas]; 

  // ── ২. Featured Research Projects / Papers ──
 const researchProjects = [
    { 
      id: 1,
      num: "01", 
      title: "Skin Disease Detection using Vision Transformers (ViT)", 
      timeline: "2024",
      desc: "A highly accurate diagnostic tool leveraging advanced Vision Transformers to classify and detect various skin diseases from dermatological imagery.", 
      tags: ["ViT", "Computer Vision", "Healthcare AI"],
      link: "#"
    },
    { 
      id: 2,
      num: "02", 
      title: "Real-Time Emotion Recognition via Deep Learning", 
      timeline: "2025",
      desc: "An advanced multimodal framework capable of analyzing facial micro-expressions to accurately detect and classify human emotions in real-time.", 
      tags: ["Deep Learning", "Computer Vision", "Affective Computing"],
      link: "#"
    },
    { 
      id: 3,
      num: "03", 
      title: "Domain-Specific QA with Retrieval-Augmented Generation", 
      timeline: "2025",
      desc: "Building a secure RAG pipeline that integrates local knowledge bases with large language models to provide hallucination-free, context-aware answers.", 
      tags: ["RAG", "LLM", "NLP"],
      link: "#"
    },
    { 
      id: 4,
      num: "04", 
      title: "Autonomous Multi-Agent Workflow Orchestration", 
      timeline: "2026",
      desc: "An intelligent framework deploying specialized AI agents that collaborate in real-time to autonomously solve multi-step tasks like code generation and data analysis.", 
      tags: ["Agentic AI", "LLMs", "Automation"],
      link: "#"
    },
  ];

  // Scatter Plot Dots Generator (Dummy Data)
  const scatterDots = Array.from({ length: 40 }).map((_, i) => ({
    x: 10 + Math.random() * 80,
    y: 10 + Math.random() * 80 + (i % 2 === 0 ? -10 : 10), // slight trend
    size: 2 + Math.random() * 3,
    opacity: 0.3 + Math.random() * 0.7
  }));

  // ── Animation Variants ──
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    // 🔥 Symmetrical 3-Column Dashboard Theme 🔥
    <div className="relative min-h-screen w-full bg-[#050505] text-white font-sans overflow-x-hidden pb-12 md:pb-4 selection:bg-yellow-500 selection:text-black">
      
      {/* ── Background: Radial Gradient & Subtle Grid ── */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
         {/* Center yellow Radial Gradient */}
         <div className="absolute w-[100vw] h-[100vw] md:w-[70vw] md:h-[70vw] bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.15)_0%,transparent_50%)] mix-blend-screen blur-[60px]" />
         {/* Subtle Blueprint Grid */}
         <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#facc15 1px, transparent 1px), linear-gradient(90deg, #facc15 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
      
      {/* ── Top Bar ── */}
      <div className="relative z-50 w-full pt-4 md:pt-6 px-4 md:px-8 lg:px-12 flex flex-col items-center">
        <Navbar theme='yellow'/>
        <div className="w-full max-w-[1500px] mt-6 md:mt-6 flex justify-between items-center lg:border-b md:border-b border-white/10 pb-4">
          <motion.a 
            href="#"
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer"
          >
            <FiArrowLeft className="text-lg md:text-xl" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] lg:block md:block hidden">Return</span>
          </motion.a>
          
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse " />
            <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-400 lg:block md:block hidden">Lab Active</span>
          </div>
        </div>
      </div>

      {/* ==============================================
          HERO SECTION (3-COLUMN LAYOUT) - Animated & Responsive
      ============================================== */}
      <div className="relative z-20 w-full max-w-[1500px] mx-auto px-4 md:px-8 lg:px-10 mt-10 md:mt-8 mb-20 md:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* ── LEFT COLUMN (WIDGETS) ── */}
          <motion.div 
            variants={containerVars} initial="hidden" animate="show"
            className="col-span-1 lg:col-span-3 flex flex-col gap-4 order-2 lg:order-1"
          >
             {/* Left Card 1: Network Graph */}
             <motion.div variants={itemVars} className="backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[200px] md:h-[220px] group hover:border-yellow-500/30 transition-colors relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none" />
                <div className="flex justify-between items-center mb-4 relative z-10">
                   <span className="text-[9px] md:text-[10px] text-gray-400 uppercase tracking-widest font-bold">Distributed Node Sync</span>
                   <FiActivity className="text-yellow-500 text-xs" />
                </div>
                {/* Simulated Network Graph */}
                <div className="flex-1 relative flex items-center justify-center mt-2 z-10">
                   <svg className="absolute inset-0 w-full h-full" overflow="visible">
                      <line x1="20%" y1="30%" x2="50%" y2="20%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="50%" y1="20%" x2="80%" y2="40%" stroke="rgba(250,204,21,0.3)" strokeWidth="1.5" />
                      <line x1="80%" y1="40%" x2="60%" y2="80%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="60%" y1="80%" x2="30%" y2="70%" stroke="rgba(250,204,21,0.3)" strokeWidth="1.5" />
                      <line x1="30%" y1="70%" x2="20%" y2="30%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="50%" y1="20%" x2="60%" y2="80%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                   </svg>
                   {/* Nodes */}
                   <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-[30%] left-[20%] w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                   <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute top-[20%] left-[50%] w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15] -translate-x-1/2 -translate-y-1/2" />
                   <div className="absolute top-[40%] left-[80%] w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                   <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2.5 }} className="absolute top-[80%] left-[60%] w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15] -translate-x-1/2 -translate-y-1/2" />
                   <div className="absolute top-[70%] left-[30%] w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                </div>
             </motion.div>

             {/* Left Card 2: Scatter Plot */}
             <motion.div variants={itemVars} className="backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[200px] md:h-[220px] group hover:border-yellow-500/30 transition-colors">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[9px] md:text-[10px] text-gray-400 uppercase tracking-widest font-bold">Accuracy Logs</span>
                   <div className="flex items-center gap-1.5 px-2 py-0.5   rounded text-[8px] text-yellow-400 uppercase">
                     <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" /> Moving
                   </div>
                </div>
                {/* Simulated Scatter Plot Area */}
                <div className="flex-1 relative border-l border-b border-white/10 mt-2">
                   {scatterDots.map((dot, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: dot.opacity, scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.02 }}
                        className="absolute bg-yellow-400 rounded-full"
                        style={{ left: `${dot.x}%`, bottom: `${dot.y}%`, width: `${dot.size}px`, height: `${dot.size}px` }} 
                      />
                   ))}
                </div>
             </motion.div>

             {/* Left Card 3: Small Stat */}
             <motion.div variants={itemVars} className="backdrop-blur-md rounded-2xl p-4 shadow-lg flex items-center justify-between group hover:border-yellow-500/30 transition-colors">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                     <FiUsers />
                   </div>
                   <span className="text-sm md:text-base text-gray-300 font-medium">Total Active Experiments:</span>
                </div>
                <span className="text-6xl md:text-6xl font-black text-yellow-400">18</span>
             </motion.div>
          </motion.div>

          {/* ── MIDDLE COLUMN (TYPOGRAPHY) ── */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
            className="col-span-1 lg:col-span-6 flex flex-col justify-center px-2 md:px-10 text-center lg:text-left order-1 lg:order-2 my-8 lg:my-0"
          >
            <div className="inline-flex justify-center lg:justify-end items-end gap-2 mb-4 md:mb-6">
               <span className="text-9xl md:text-8xl lg:text-9xl font-black text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.3)]" style={{ fontFamily: "'Playfair Display', serif" }}>03</span>
               <div className="h-[2px] w-12 bg-yellow-400/50 hidden lg:block mb-4" />
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-black tracking-tighter leading-[1.1] text-white mb-4 md:mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Research & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-100">Innovation.</span>
            </h1>
            
            <p className="text-gray-400 text-xs md:text-sm lg:text-base font-light leading-relaxed max-w-sm md:max-w-lg mx-auto lg:mx-0">
Optimizing Vision Transformers for precise skin disease detection and affective computing. Integrating LLM agents and Retrieval-Augmented Generation (RAG) to bridge the gap between complex visual data and intelligent automation.            </p>

            <div className="mt-6 md:mt-8 text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">
              Portfolio Edition 2026
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN (WIDGETS) ── */}
          <motion.div 
            variants={containerVars} initial="hidden" animate="show"
            className="col-span-1 lg:col-span-3 flex flex-col gap-4 order-3 lg:order-3"
          >
             {/* Right Card 1: Bar Chart */}
             <motion.div variants={itemVars} className="backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[160px] md:h-[180px] group hover:border-yellow-500/30 transition-colors">
               <div className="flex justify-between items-center mb-3">
                  <span className="text-[9px] md:text-[10px] text-gray-400 uppercase tracking-widest font-bold">Node Traffic</span>
                  <span className="text-[8px] md:text-[9px] font-bold text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded uppercase tracking-widest">
                     +24% Load
                  </span>
               </div>
               <div className="flex-1 flex items-end justify-between gap-1 md:gap-1.5 w-full mt-2">
                  {[35, 50, 40, 65, 45, 80, 55, 95, 70, 100].map((val, i) => {
                     const isHighlight = val > 75; 
                     return (
                        <div key={i} className="w-full h-full bg-white/5 rounded-t-sm flex items-end overflow-hidden group/bar relative">
                           <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/bar:opacity-100 transition-opacity z-10" />
                           <motion.div 
                             initial={{ height: "0%" }} whileInView={{ height: `${val}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.05 }}
                             className={`w-full rounded-t-sm transition-all duration-300 ${isHighlight ? 'bg-gradient-to-t from-yellow-600 to-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.2)]' : 'bg-white/20 group-hover/bar:bg-white/40'}`}
                           />
                        </div>
                     );
                  })}
               </div>
             </motion.div>

             {/* Right Card 2: Gauge Chart */}
             <motion.div variants={itemVars} className="backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[160px] md:h-[180px] group hover:border-yellow-500/30 transition-colors overflow-hidden">
                <div className="flex-1 relative flex items-end justify-center mb-4">
                   <div className="w-32 h-16 md:w-40 md:h-20 border-[4px] border-b-0 border-white/10 rounded-t-full relative overflow-hidden">
                     <div className="absolute inset-0 border-[4px] border-b-0 border-yellow-400 rounded-t-full origin-bottom -rotate-45" />
                   </div>
                   <motion.div 
                     initial={{ rotate: -90 }} animate={{ rotate: 25 }} transition={{ duration: 1.5, ease: "easeOut" }}
                     className="absolute bottom-0 left-1/2 w-[2px] h-[60px] md:h-[70px] bg-white origin-bottom -translate-x-1/2" 
                   />
                   <div className="absolute bottom-[-4px] left-1/2 w-2 h-2 bg-white rounded-full -translate-x-1/2" />
                </div>
                <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">
                  Network Bandwidth
                </div>
             </motion.div>

             {/* Right Card 3: Data Table */}
             <motion.div variants={itemVars} className="backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col flex-1 group hover:border-yellow-500/30 transition-colors min-h-[160px]">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[9px] md:text-[10px] text-gray-300 uppercase tracking-widest font-bold">Latest Validations</span>
                   <FiDatabase className="text-gray-500 text-xs" />
                </div>
                <div className="flex flex-col gap-2 md:gap-3">
                   <div className="grid grid-cols-4 text-[7px] md:text-[8px] text-gray-500 uppercase font-bold border-b border-white/5 pb-1">
                      <span className="col-span-2">Name</span>
                      <span className="text-center">Loss</span>
                      <span className="text-right">Data</span>
                   </div>
                   {[
                     { n: "Epoch 12", l: "0.28", d: "99.5%" },
                     { n: "Epoch 13", l: "0.27", d: "99.6%" },
                     { n: "Epoch 14", l: "0.23", d: "99.8%" }
                   ].map((row, i) => (
                     <div key={i} className="grid grid-cols-4 text-[9px] md:text-[10px] text-gray-300 items-center">
                        <span className="col-span-2 text-white">{row.n}</span>
                        <span className="text-center text-yellow-400">{row.l}</span>
                        <span className="text-right font-medium">{row.d}</span>
                     </div>
                   ))}
                </div>
             </motion.div>
          </motion.div>

        </div>
      </div>


      {/* ==============================================
          SECTION 1: FOCUS AREAS (Sleek Marquee)
      ============================================== */}
      <div className="relative z-10 w-full mb-20 md:mb-32 border-y border-white/5 py-10 md:py-16 bg-[#080808]/50">
        
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 mb-6 md:mb-8">
          <h2 className="text-base md:text-xl font-bold uppercase tracking-widest text-white/40">Core Focus Areas</h2>
        </div>

        <div className="w-full overflow-hidden relative">
          <div className="absolute top-0 bottom-0 left-0 w-12 md:w-24 bg-gradient-to-r from-[#050505] to-transparent z-20" />
          <div className="absolute top-0 bottom-0 right-0 w-12 md:w-24 bg-gradient-to-l from-[#050505] to-transparent z-20" />

          <motion.div
            className="flex gap-4 md:gap-8 w-max pl-4 md:pl-8"
            animate={{ x: ["-50%", "0%"] }} 
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }} 
          >
            {marqueeItems.map((area, index) => (
              <div
                key={index}
                className="w-[240px] md:w-[350px] group flex flex-col gap-3 md:gap-4 bg-transparent shrink-0"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-lg md:text-xl text-gray-400 group-hover:bg-yellow-500 group-hover:text-black group-hover:border-yellow-500 transition-all duration-300 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]">
                  {area.icon}
                </div>
                <div>
                  <h3 className="text-base md:text-xl font-bold text-white mb-1 md:mb-2 group-hover:text-yellow-400 transition-colors">{area.title}</h3>
                  <p className="text-[10px] md:text-sm text-gray-500 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>


      {/* ==============================================
          SECTION 2: SELECTED PAPERS (Interactive List View)
      ============================================== */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 mb-20 md:mb-32">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4 md:gap-6">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Selected Works
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-[0.2em]">Latest Publications</p>
        </div>

        {/* ── Editorial List Layout ── */}
        <div className="flex flex-col border-t border-white/10">
          {researchProjects.map((project, index) => (
            <motion.a
              href={project.link}
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 py-6 md:py-12 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-2 md:px-8 md:-mx-8"
            >
              
              {/* 1. Number & Title */}
              <div className="flex items-start gap-4 md:gap-10 w-full md:w-[60%]">
                <span className="text-base md:text-2xl font-light text-gray-500 group-hover:text-yellow-500 transition-colors shrink-0 md:pt-1">
                  {project.num}
                </span>
                <div className="flex flex-col gap-2 md:gap-3">
                  <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-400 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed line-clamp-2 md:line-clamp-none max-w-lg">
                    {project.desc}
                  </p>
                </div>
              </div>

              {/* 2. Tags & Year */}
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-[30%] gap-3 md:gap-4 pl-8 md:pl-0 mt-2 md:mt-0">
                <div className="flex flex-wrap md:justify-end gap-1.5 md:gap-2">
                  {project.tags.slice(0,2).map((tag, i) => (
                     <span key={i} className="px-2 md:px-3 py-1 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-white/10 rounded-full group-hover:border-yellow-500/30 transition-colors">
                       {tag}
                     </span>
                  ))}
                </div>
                <span className="text-xs md:text-sm font-bold text-gray-500">{project.timeline}</span>
              </div>

              {/* 3. Arrow Icon */}
              <div className="hidden md:flex items-center justify-end w-[10%]">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-yellow-500 group-hover:text-black group-hover:border-yellow-500 transition-all duration-300">
                  <FiArrowUpRight className="text-lg md:text-2xl group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </div>

            </motion.a>
          ))}
        </div>

      </div>
<Footer />
    </div>
  );
}