import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowUpRight, FiDatabase, FiLayers, FiActivity, FiUsers, FiServer } from 'react-icons/fi';
import { FaBrain, FaNetworkWired } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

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
      title: "Mitigating Hallucinations in Large Language Models", 
      timeline: "2025",
      desc: "A novel framework introducing real-time factual cross-referencing during token generation, significantly reducing hallucination rates.", 
      tags: ["LLM", "NLP", "Fact-Checking"],
      link: "#"
    },
    { 
      id: 2,
      num: "02", 
      title: "Adaptive Multi-Agent Systems in Environments", 
      timeline: "2025",
      desc: "Designing a decentralized communication protocol for autonomous agents to collaboratively optimize resource allocation.", 
      tags: ["Agentic AI", "Reinforcement Learning"],
      link: "#"
    },
    { 
      id: 3,
      num: "03", 
      title: "Synthetic Data Generation for Computer Vision", 
      timeline: "2024",
      desc: "Leveraging advanced diffusion models to generate high-fidelity, edge-case synthetic datasets for imbalanced real-world data.", 
      tags: ["Computer Vision", "Generative AI"],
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

  return (
    // 🔥 Symmetrical 3-Column Dashboard Theme 🔥
    <div className="relative min-h-screen w-full bg-[#050505] text-white font-sans overflow-x-hidden pb-32 selection:bg-yellow-500 selection:text-black">
      
      {/* ── Background: Radial Gradient & Subtle Grid ── */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
         {/* Center yellow Radial Gradient */}
         <div className="absolute w-[100vw] h-[100vw] md:w-[70vw] md:h-[70vw] bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.15)_0%,transparent_50%)] mix-blend-screen blur-[60px]" />
         {/* Subtle Blueprint Grid */}
         <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#facc15 1px, transparent 1px), linear-gradient(90deg, #facc15 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
      
      {/* ── Top Bar ── */}
      <div className="relative z-50 w-full pt-6 px-4 md:px-8 lg:px-12 flex flex-col items-center">
        <Navbar theme='yellow'/>
        <div className="w-full max-w-[1500px] mt-8 md:mt-10 flex justify-between items-center border-b border-white/10 pb-4">
          <motion.a 
            href="#"
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer"
          >
            <FiArrowLeft className="text-xl" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">Return</span>
          </motion.a>
          
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-green-400">Lab Active</span>
          </div>
        </div>
      </div>

      {/* ==============================================
          HERO SECTION (3-COLUMN LAYOUT)
      ============================================== */}
      <div className="relative z-20 w-full max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 mt-12 md:mt-8 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* ── LEFT COLUMN (WIDGETS) ── */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            className="col-span-1 lg:col-span-3 flex flex-col gap-4 order-2 lg:order-1"
          >
             {/* Left Card 1: Network Graph */}
             <div className=" backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[220px] group hover:border-yellow-500/30 transition-colors relative overflow-hidden">
                <div className="absolute inset-0  pointer-events-none" />
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Distributed Node Sync</span>
                   <FiActivity className="text-yellow-500 text-xs" />
                </div>
                {/* Simulated Network Graph */}
                <div className="flex-1 relative flex items-center justify-center mt-2">
                   <svg className="absolute inset-0 w-full h-full" overflow="visible">
                      <line x1="20%" y1="30%" x2="50%" y2="20%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="50%" y1="20%" x2="80%" y2="40%" stroke="rgba(250,204,21,0.3)" strokeWidth="1.5" />
                      <line x1="80%" y1="40%" x2="60%" y2="80%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="60%" y1="80%" x2="30%" y2="70%" stroke="rgba(250,204,21,0.3)" strokeWidth="1.5" />
                      <line x1="30%" y1="70%" x2="20%" y2="30%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="50%" y1="20%" x2="60%" y2="80%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                   </svg>
                   {/* Nodes */}
                   <div className="absolute top-[30%] left-[20%] w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                   <div className="absolute top-[20%] left-[50%] w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15] -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                   <div className="absolute top-[40%] left-[80%] w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                   <div className="absolute top-[80%] left-[60%] w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15] -translate-x-1/2 -translate-y-1/2" />
                   <div className="absolute top-[70%] left-[30%] w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                </div>
             </div>

             {/* Left Card 2: Scatter Plot */}
             <div className=" backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[220px] group hover:border-yellow-500/30 transition-colors">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Accuracy Logs</span>
                   <div className="flex items-center gap-1.5 px-2 py-0.5  rounded text-[8px] text-yellow-400 uppercase">
                     <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" /> Moving
                   </div>
                </div>
                {/* Simulated Scatter Plot Area */}
                <div className="flex-1 relative border-l border-b border-white/10 mt-2">
                   {scatterDots.map((dot, i) => (
                      <div 
                        key={i} 
                        className="absolute bg-yellow-400 rounded-full"
                        style={{ 
                          left: `${dot.x}%`, 
                          bottom: `${dot.y}%`, 
                          width: `${dot.size}px`, 
                          height: `${dot.size}px`, 
                          opacity: dot.opacity 
                        }} 
                      />
                   ))}
                </div>
             </div>

             {/* Left Card 3: Small Stat */}
             <div className=" backdrop-blur-md  rounded-2xl  shadow-lg flex items-center justify-between group hover:border-yellow-500/30 transition-colors">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                     <FiUsers />
                   </div>
                   <span className="text-[10px] md:text-base text-gray-300 font-medium">Total Active Experiments:</span>
                </div>
                <span className="text-7xl font-black text-yellow-400">18</span>
             </div>
          </motion.div>

          {/* ── MIDDLE COLUMN (TYPOGRAPHY) ── */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="col-span-1 lg:col-span-6 flex flex-col justify-center px-4 md:px-10 text-center lg:text-left order-1 lg:order-2"
          >
            <div className="inline-flex justify-center lg:justify-start items-center gap-2 mb-6">
               <span className="text-5xl md:text-7xl font-black text-yellow-400" style={{ fontFamily: "'Playfair Display', serif" }}>03</span>
               <div className="h-[2px] w-12 bg-yellow-400/50 hidden lg:block" />
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-black tracking-tighter leading-[1] text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Research & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-100">Innovation.</span>
            </h1>
            
            <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed max-w-lg mx-auto lg:mx-0">
              Mitigating Hallucinations in Vision Transformers through novel data generation and adaptive attention mechanisms. Leveraging advanced synthetic datasets to improve cross-domain generalization.
            </p>

            <div className="mt-8 text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">
              Portfolio Edition 2026
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN (WIDGETS) ── */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="col-span-1 lg:col-span-3 flex flex-col gap-4 order-3 lg:order-3"
          >
             {/* Right Card 1: Ring Chart */}
           {/* Right Card 1: Bar Chart (Replaced Ring Chart) */}
<div className=" backdrop-blur-md border-b border-white/40 rounded-2xl p-5 shadow-lg flex flex-col h-[160px] group hover:border-yellow-500/30 transition-colors">
   
   {/* ── Chart Header ── */}
   <div className="flex justify-between items-center mb-3">
      <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Node Traffic</span>
      <span className="text-[9px] font-bold text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded uppercase tracking-widest">
         +24% Load
      </span>
   </div>
   
   {/* ── Animated Bars ── */}
   <div className="flex-1 flex items-end justify-between gap-1.5 md:gap-2 w-full mt-2">
      {[35, 50, 40, 65, 45, 80, 55, 95, 70, 100].map((val, i) => {
         const isHighlight = val > 75; 
         
         return (
            <div key={i} className="w-full h-full bg-white/5 rounded-t-sm flex items-end overflow-hidden group/bar relative">
               
               <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/bar:opacity-100 transition-opacity z-10 cursor-pointer" />
               
               <motion.div 
                 initial={{ height: "0%" }}
                 whileInView={{ height: `${val}%` }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                 className={`w-full rounded-t-sm transition-all duration-300 ${
                    isHighlight 
                      ? 'bg-gradient-to-t from-yellow-600 to-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.2)]' 
                      : 'bg-white/20 group-hover/bar:bg-white/40'
                 }`}
               />
            </div>
         );
      })}
   </div>
</div>

             {/* Right Card 2: Gauge Chart */}
             <div className=" backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col h-[160px] group hover:border-yellow-500/30 transition-colors overflow-hidden">
                <div className="flex-1 relative flex items-end justify-center mb-4">
                   {/* Half Circle Gauge */}
                   <div className="w-48 h-24 border-[4px] border-b-0 border-white/10 rounded-t-full relative overflow-hidden">
                     {/* Filled Part */}
                     <div className="absolute inset-0 border-[4px] border-b-0 border-yellow-400 rounded-t-full origin-bottom -rotate-45" />
                   </div>
                   {/* Needle */}
                   <div className="absolute bottom-0 left-1/2 w-[2px] h-[75px] bg-white origin-bottom rotate-[25deg] -translate-x-1/2" />
                   <div className="absolute bottom-[-4px] left-1/2 w-2 h-2 bg-white rounded-full -translate-x-1/2" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">
                  Network Bandwidth
                </div>
             </div>

             {/* Right Card 3: Data Table */}
             <div className=" backdrop-blur-md  rounded-2xl p-5 shadow-lg flex flex-col flex-1 group hover:border-yellow-500/30 transition-colors min-h-[160px]">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[10px] text-gray-300 uppercase tracking-widest font-bold">Latest Validations</span>
                   <FiDatabase className="text-gray-500 text-xs" />
                </div>
                <div className="flex flex-col gap-2">
                   <div className="grid grid-cols-4 text-[8px] text-gray-500 uppercase font-bold border-b border-white/5 pb-1">
                      <span className="col-span-2">Name</span>
                      <span className="text-center">Loss</span>
                      <span className="text-right">Data</span>
                   </div>
                   {[
                     { n: "Epoch 12", l: "0.28", d: "99.5%" },
                     { n: "Epoch 13", l: "0.27", d: "99.6%" },
                     { n: "Epoch 14", l: "0.23", d: "99.8%" }
                   ].map((row, i) => (
                     <div key={i} className="grid grid-cols-4 text-[10px] text-gray-300 items-center">
                        <span className="col-span-2 text-white">{row.n}</span>
                        <span className="text-center text-yellow-400">{row.l}</span>
                        <span className="text-right font-medium">{row.d}</span>
                     </div>
                   ))}
                </div>
             </div>
          </motion.div>

        </div>
      </div>


      {/* ==============================================
          SECTION 1: FOCUS AREAS (Sleek Marquee)
      ============================================== */}
      <div className="relative z-10 w-full mb-32 border-y border-white/5 py-16 bg-[#080808]/50">
        
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 mb-8">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-widest text-white/40">Core Focus Areas</h2>
        </div>

        <div className="w-full overflow-hidden relative">
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-20" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-20" />

          <motion.div
            className="flex gap-8 w-max pl-8"
            animate={{ x: ["-50%", "0%"] }} 
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }} 
          >
            {marqueeItems.map((area, index) => (
              <div
                key={index}
                className="w-[280px] md:w-[350px] group flex flex-col gap-4 bg-transparent shrink-0"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-xl text-gray-400 group-hover:bg-yellow-500 group-hover:text-black group-hover:border-yellow-500 transition-all duration-300">
                  {area.icon}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">{area.title}</h3>
                  <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>


      {/* ==============================================
          SECTION 2: SELECTED PAPERS (Interactive List View)
      ============================================== */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 mb-32">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Selected Works
          </h2>
          <p className="text-gray-400 text-sm font-bold uppercase tracking-[0.2em]">Latest Publications</p>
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
              className="group relative flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 md:py-12 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-4 md:px-8 -mx-4 md:-mx-8"
            >
              
              {/* 1. Number & Title */}
              <div className="flex items-start gap-6 md:gap-10 w-full md:w-[60%]">
                <span className="text-lg md:text-2xl font-light text-gray-500 group-hover:text-yellow-500 transition-colors shrink-0 pt-1">
                  {project.num}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-400 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed line-clamp-2 md:line-clamp-none max-w-lg">
                    {project.desc}
                  </p>
                </div>
              </div>

              {/* 2. Tags & Year */}
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-[30%] gap-4 pl-12 md:pl-0">
                <div className="flex flex-wrap md:justify-end gap-2">
                  {project.tags.slice(0,2).map((tag, i) => (
                     <span key={i} className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-white/10 rounded-full group-hover:border-yellow-500/30 transition-colors">
                       {tag}
                     </span>
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-500">{project.timeline}</span>
              </div>

              {/* 3. Arrow Icon */}
              <div className="hidden md:flex items-center justify-end w-[10%]">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-yellow-500 group-hover:text-black group-hover:border-yellow-500 transition-all duration-300">
                  <FiArrowUpRight className="text-2xl group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </div>

            </motion.a>
          ))}
        </div>

      </div>

    </div>
  );
}