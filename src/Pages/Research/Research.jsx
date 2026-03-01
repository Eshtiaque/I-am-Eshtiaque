import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowUpRight, FiCpu, FiDatabase, FiLayers, FiActivity, FiGlobe } from 'react-icons/fi';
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

  // ── ২. Featured Research Projects / Papers (List View Version) ──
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
    { 
      id: 4,
      num: "04", 
      title: "Blockchain-Secured FL against Poisoning", 
      timeline: "2024",
      desc: "Implemented a Proof-of-Work (PoW) blockchain consensus mechanism to defend Federated Learning networks against malicious nodes.", 
      tags: ["Blockchain", "Federated Learning"],
      link: "#"
    },
  ];

  return (
    // 🔥 Ultra-Minimal Dark Theme with yellow Radial Gradient 🔥
    <div className="relative min-h-screen w-full bg-[#050505] text-white font-sans overflow-x-hidden pb-32 selection:bg-yellow-500 selection:text-black">
      
      {/* ── Background: Radial Gradient & Subtle Noise ── */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
         {/* Center yellow Radial Gradient */}
         <div className="absolute w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15)_0%,transparent_60%)] mix-blend-screen blur-[50px]" />
         {/* Subtle Noise Texture */}
         <div className="absolute inset-0 opacity-[0.03]" 
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
         />
      </div>
      
      {/* ── Top Bar ── */}
      <div className="relative z-50 w-full pt-6 px-4 md:px-8 lg:px-12 flex flex-col items-center">
        <Navbar theme='yellow'/>
        <div className="w-full max-w-[1400px] mt-8 md:mt-20 flex justify-between items-center    border-b border-white/10 pb-4">
          <motion.a 
            href="#"
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer"
          >
            <FiArrowLeft className="text-xl" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">Return</span>
          </motion.a>
          
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300">Lab Active</span>
          </div>
        </div>
      </div>

      {/* ==============================================
          HERO SECTION (3-Column Layout: Cards - Text - Cards)
      ============================================== */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 mt-12 md:mt-20 mb-32 grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-10 items-center">
        
        {/* ── Left Column (Cards) ── */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="col-span-1 flex flex-col gap-6 order-2 lg:order-1"
        >
           {/* Card L1: Node Sync */}
           <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-6 hover:border-yellow-500/30 transition-colors shadow-lg">
              <div className="flex justify-between items-center mb-6">
                 <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Node Sync</span>
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              </div>
              {/* Custom Animation Graphic */}
              <div className="flex items-center justify-between h-6">
                 <div className="w-2 h-2 rounded-full bg-yellow-500 animate-ping" />
                 <div className="flex-1 h-[1px] bg-gradient-to-r from-yellow-500/50 via-white/20 to-yellow-500/50" />
                 <div className="w-2 h-2 rounded-full bg-yellow-400 animate-ping delay-150" />
              </div>
              <div className="mt-4 text-xs text-gray-400">Distributed Net Active</div>
           </div>

           {/* Card L2: Global Accuracy */}
           <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-6 hover:border-yellow-500/30 transition-colors shadow-lg">
              <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest block mb-3">Global Accuracy</span>
              <h2 className="text-4xl lg:text-5xl font-black text-white">99.8<span className="text-xl text-yellow-500">%</span></h2>
              <div className="w-full bg-white/5 h-1 mt-4 rounded-full overflow-hidden">
                 <div className="bg-yellow-500 h-full w-[99.8%]" />
              </div>
           </div>
        </motion.div>

        {/* ── Middle Column (Center Text) ── */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="col-span-1 lg:col-span-2 flex flex-col items-center text-center order-1 lg:order-2"
        >
          <div className="px-5 py-2 rounded-full border border-yellow-500/30 text-yellow-500 text-[10px] font-bold uppercase tracking-widest mb-6 md:mb-8 backdrop-blur-sm bg-yellow-500/5 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
            Intelligence Portfolio
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tighter leading-[1] text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Research & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200 italic">Innovation.</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base font-light max-w-md leading-relaxed">
            Exploring the intersections of distributed machine learning, computer vision, and secure AI systems to solve real-world complexities.
          </p>
        </motion.div>

        {/* ── Right Column (Cards) ── */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="col-span-1 flex flex-col gap-6 order-3 lg:order-3"
        >
           {/* Card R1: Network Bandwidth */}
           <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-6 hover:border-yellow-500/30 transition-colors shadow-lg">
              <div className="flex justify-between items-center mb-5">
                 <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Bandwidth</span>
                 <FiActivity className="text-yellow-500 text-lg" />
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-3">
                 <motion.div className="bg-gradient-to-r from-yellow-600 to-yellow-400 h-full w-full" animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
              </div>
              <div className="flex justify-between text-xs font-medium text-white">
                 <span>Transmission</span>
                 <span className="text-yellow-400">1.2 TB/s</span>
              </div>
           </div>

           {/* Card R2: Highlight Stats */}
           <div className="bg-yellow-500 rounded-3xl p-6 flex flex-col justify-between text-black hover:bg-yellow-400 transition-colors shadow-[0_10px_30px_rgba(249,115,22,0.2)]">
              <span className="text-black/70 text-[10px] font-bold uppercase tracking-widest mb-2">Total Publications</span>
              <div className="flex justify-between items-end mt-2">
                 <h2 className="text-5xl lg:text-6xl font-black">12</h2>
                 <FiGlobe className="text-3xl opacity-50 mb-1 animate-[spin_10s_linear_infinite]" />
              </div>
           </div>
        </motion.div>

      </div>


      {/* ==============================================
          SECTION 1: FOCUS AREAS (Sleek Marquee)
      ============================================== */}
      <div className="relative z-10 w-full mb-40 border-y border-white/5 py-16 bg-[#080808]/50 backdrop-blur-sm">
        
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 mb-8">
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white/50">Core Focus Areas</h2>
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
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-xl text-gray-400 group-hover:bg-yellow-500 group-hover:text-black group-hover:border-yellow-500 transition-all duration-300 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]">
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
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 mb-32">
        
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
                  <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-400 transition-colors">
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