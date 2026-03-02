import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink, FiActivity, FiDatabase, FiArrowDownRight, FiCpu, FiTarget } from 'react-icons/fi';
import { FaRobot, FaBrain, FaWaveSquare, FaPlane, FaProjectDiagram } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

export default function AIProjectsPage() {
  const [activeId, setActiveId] = useState(1);

  // ── AI & ML Projects Data (Pink/Purple Theme) ──
  const projects = [
    {
      id: 1,
      title: "Bangla AI Chatbot",
      category: "Generative AI & NLP",
      desc: "An intelligent conversational agent built for the Bengali language. It utilizes a Retrieval-Augmented Generation (RAG) approach powered by Llama 3.1, with a clean interface deployed on Streamlit.",
      tags: ["Llama 3.1", "RAG", "Streamlit", "NLP"],
      icon: <FaRobot />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "#",
      live: "#"
    },
    {
      id: 2,
      title: "Multi-Tool Med Agent",
      category: "Agentic AI",
      desc: "An advanced healthcare assistant capable of complex reasoning and tool execution. Built using LangChain and Groq to process medical data, answer queries, and assist in diagnostic workflows.",
      tags: ["LangChain", "Groq", "LLM Agents"],
      icon: <FiActivity />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "#",
      live: "#"
    },
    {
      id: 3,
      title: "Emotion Recognition",
      category: "Audio Processing",
      desc: "A deep learning pipeline designed to classify human emotions from audio signals. The project includes a comparative analysis of CNN, LSTM, and Hybrid model architectures.",
      tags: ["CNN", "LSTM", "Audio", "Keras"],
      icon: <FaWaveSquare />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "#",
      live: "#"
    },
    {
      id: 4,
      title: "Disease Detect FL",
      category: "Computer Vision",
      desc: "A privacy-preserving medical imaging solution. It implements a Vision Transformer (ViT) architecture trained across decentralized nodes using Split Federated Learning to protect raw patient data.",
      tags: ["Vision Transformers", "PyTorch"],
      icon: <FaBrain />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "#",
      live: "#"
    },
    {
      id: 5,
      title: "Failure Prediction",
      category: "Predictive Analytics",
      desc: "A predictive maintenance AI for the aviation industry. Involves fine-tuning a BERT model on unstructured maintenance logs and technician reports to predict critical system failures before they occur.",
      tags: ["BERT", "NLP", "Transformers"],
      icon: <FaPlane />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "#",
      live: "#"
    },
    {
      id: 6,
      title: "SQuAD QA System",
      category: "Transfer Learning",
      desc: "An intelligent QA system developed by fine-tuning a pre-trained BERT model on the Stanford Question Answering Dataset (SQuAD) to extract precise answers from given context paragraphs.",
      tags: ["BERT", "SQuAD", "Hugging Face"],
      icon: <FiDatabase />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "#",
      live: "#"
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030108] text-white font-sans overflow-x-hidden pb-32 selection:bg-pink-500/30 selection:text-pink-200">
      
      {/* ── Background Ambient Glows ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[40%] left-[-10%] w-[60vw] h-[60vw] bg-pink-700/10 blur-[150px] rounded-full animate-fluid-1" />
         <div className="absolute bottom-[-20%] right-[10%] w-[70vw] h-[70vw] bg-magenta-700/10 blur-[200px] rounded-full animate-fluid-3" />
      </div>
      
      {/* ── Top Bar & Return Button ── */}
      <div className="absolute top-0 left-0 w-full z-50 pointer-events-none">
         <div className="flex justify-center pt-6 px-4 md:px-10 pointer-events-auto">
           <Navbar theme='pink' />
         </div>
         <div className="max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16 mt-8 flex justify-between items-center w-full pointer-events-auto">
           <motion.button 
             whileHover={{ x: -5 }}
             whileTap={{ scale: 0.95 }}
             className="flex items-center gap-2 px-5 py-2.5 rounded-full   text-gray-400 hover:text-white hover:bg-pink-500/10 hover:border-pink-500/30 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-md group"
           >
             <FiArrowLeft className="text-base group-hover:text-pink-300 transition-colors" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] mt-[1px]">Return</span>
           </motion.button>
         </div>
      </div>

      {/* ==============================================
          🔥 FULL SCREEN GLASS HERO SECTION 🔥
      ============================================== */}
      <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden border-b border-white/5 perspective-1000">
        
        {/* ── BACKGROUND VIDEO ── */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video 
            src="/public/video/14852676_1920_1080_30fps.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            onCanPlay={(e) => (e.target.playbackRate = 1.5)}
            className="w-full h-full object-cover opacity-50 filter brightness-110 contrast-125" 
          />
        </div>

        {/* ── FULL SCREEN GLASS OVERLAYS ── */}
        <div className="absolute inset-0 z-10 bg-[#030108]/60 backdrop-blur-[8px] pointer-events-none" />
        <div className="absolute inset-0 z-10 bg-pink-500/5 mix-blend-overlay animate-pulse pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030108] to-transparent z-10 pointer-events-none" />

        {/* ==============================================
            🔥 8 WANDERING MINI PILLS (LEFT 4, RIGHT 4) 🔥
        ============================================== */}
        
        {/* --- LEFT SIDE PILLS --- */}
        {/* Left 1 */}
        <motion.div
          animate={{ x: [0, 40, -20, 30, 0], y: [0, -30, 40, -10, 0], rotate: [0, 10, -5, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:flex absolute top-[25%] left-[8%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-pink-500/30 shadow-[0_5px_15px_rgba(236,72,153,0.2)] z-30 pointer-events-none"
        >
           <FiActivity className="text-pink-400 text-sm animate-pulse" />
           <span className="text-[9px] text-pink-100 font-bold tracking-widest uppercase">Latency: 12ms</span>
        </motion.div>

        {/* Left 2 */}
        <motion.div
          animate={{ x: [0, -30, 50, -40, 0], y: [0, 50, -20, 40, 0], rotate: [0, -15, 10, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="hidden md:flex absolute top-[45%] left-[5%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-[0_5px_15px_rgba(168,85,247,0.2)] z-30 pointer-events-none"
        >
           <FiCpu className="text-purple-400 text-sm" />
           <span className="text-[9px] text-purple-100 font-bold tracking-widest uppercase">GPU: RTX 4090</span>
        </motion.div>

        {/* Left 3 */}
        <motion.div
          animate={{ x: [0, 50, -30, 20, 0], y: [0, -40, 60, -30, 0], rotate: [0, 20, -10, 5, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="hidden md:flex absolute bottom-[35%] left-[12%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-pink-500/30 shadow-[0_5px_15px_rgba(236,72,153,0.2)] z-30 pointer-events-none"
        >
           <FaBrain className="text-pink-400 text-sm" />
           <span className="text-[9px] text-pink-100 font-bold tracking-widest uppercase">Acc: 99.4%</span>
        </motion.div>

        {/* Left 4 */}
        <motion.div
          animate={{ x: [0, -40, 20, -50, 0], y: [0, 30, -50, 20, 0], rotate: [0, -5, 15, -10, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="hidden md:flex absolute bottom-[15%] left-[8%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-[0_5px_15px_rgba(168,85,247,0.2)] z-30 pointer-events-none"
        >
           <FaWaveSquare className="text-purple-400 text-sm" />
           <span className="text-[9px] text-purple-100 font-bold tracking-widest uppercase">Epochs: 120</span>
        </motion.div>

        {/* --- RIGHT SIDE PILLS --- */}
        {/* Right 1 */}
        <motion.div
          animate={{ x: [0, -50, 30, -40, 0], y: [0, 40, -30, 50, 0], rotate: [0, -10, 15, -5, 0] }}
          transition={{ duration: 21, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:flex absolute top-[22%] right-[12%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-[0_5px_15px_rgba(168,85,247,0.2)] z-30 pointer-events-none"
        >
           <FiDatabase className="text-purple-400 text-sm animate-bounce" />
           <span className="text-[9px] text-purple-100 font-bold tracking-widest uppercase">Nodes: 1,402</span>
        </motion.div>

        {/* Right 2 */}
        <motion.div
          animate={{ x: [0, 30, -40, 20, 0], y: [0, -50, 40, -30, 0], rotate: [0, 15, -10, 20, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="hidden md:flex absolute top-[40%] right-[8%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-pink-500/30 shadow-[0_5px_15px_rgba(236,72,153,0.2)] z-30 pointer-events-none"
        >
           <FiTarget className="text-pink-400 text-sm" />
           <span className="text-[9px] text-pink-100 font-bold tracking-widest uppercase">Loss: 0.012</span>
        </motion.div>

        {/* Right 3 */}
        <motion.div
          animate={{ x: [0, -40, 50, -20, 0], y: [0, -60, 20, -40, 0], rotate: [0, -20, 10, -15, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="hidden md:flex absolute bottom-[30%] right-[15%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-green-500/30 shadow-[0_5px_15px_rgba(34,197,94,0.2)] z-30 pointer-events-none"
        >
           <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
           <span className="text-[9px] text-gray-200 font-bold tracking-widest uppercase">Status: Online</span>
        </motion.div>

        {/* Right 4 */}
        <motion.div
          animate={{ x: [0, 40, -30, 50, 0], y: [0, 40, -50, 30, 0], rotate: [0, 10, -20, 5, 0] }}
          transition={{ duration: 23, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          className="hidden md:flex absolute bottom-[12%] right-[8%] items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-[0_5px_15px_rgba(168,85,247,0.2)] z-30 pointer-events-none"
        >
           <FaProjectDiagram className="text-purple-400 text-sm" />
           <span className="text-[9px] text-purple-100 font-bold tracking-widest uppercase">F1-Score: 0.98</span>
        </motion.div>


        {/* ── SIGNATURE STYLED CENTERED TEXT CONTENT ── */}
        <div className="relative z-40 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="flex flex-col items-center"
          >
             {/* Small Top Pill */}
             {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-pink-500/30 text-pink-300 text-[9px] font-black uppercase tracking-[0.3em] mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(236,72,153,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" /> Neural Index
             </div> */}

             {/* 🔥 SIGNATURE STYLE TITLE 🔥 */}
             <div className="mb-8 transform -rotate-2">
                <h1 
                  className="text-7xl sm:text-8xl md:text-[9vw] tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-pink-500 drop-shadow-[0_0_30px_rgba(244,114,182,0.8)]"
                  style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive", lineHeight: "1.2" }}
                >
                  Artificial Intelligence
                </h1>
             </div>

             {/* Sleek Description */}
             <p className="text-gray-300 text-sm md:text-base lg:text-lg font-light tracking-wide leading-relaxed max-w-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,1)]  p-4 rounded-2xl backdrop-blur-[2px] ">
               An interactive directory of my Machine Learning architectures. Explore generative models, agentic workflows, and predictive analytics.
             </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-pink-400 flex flex-col items-center gap-3 pointer-events-none z-40 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]"
        >
          <div className="w-16 h-16 rounded-full  flex items-center justify-center  backdrop-blur-md">
             <FiArrowDownRight className="text-2xl rotate-45" />
          </div>
        </motion.div>

      </div>


      {/* ==============================================
          🔥 NEW: ABOUT THE ARCHITECTURE SECTION 🔥
      ============================================== */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16 pt-24 pb-10">
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2.5rem] bg-gradient-to-br from-white/[0.04] to-black/60 backdrop-blur-2xl border border-white/10 p-8 md:p-14 lg:p-20 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
         >
            {/* Inner ambient glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
               
               {/* Left side text */}
               <div className="flex-1">
                  <div className="inline-flex items-center gap-2 mb-4">
                     <span className="w-8 h-[1px] bg-pink-500" />
                     <span className="text-pink-400 text-[10px] font-bold uppercase tracking-[0.2em]">Project Overview</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                     Pioneering <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">Next-Gen</span> <br/> Cognitive Systems.
                  </h2>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                     This repository serves as a centralized hub for my advanced research and implementations in Artificial Intelligence. It encompasses a wide spectrum of technologies, from creating highly responsive <strong className="text-gray-200">Generative NLP models</strong> to architecting complex <strong className="text-gray-200">Agentic Healthcare workflows</strong>.
                  </p>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                     A major focus of this initiative is developing <strong className="text-gray-200">Privacy-Preserving Computer Vision</strong> solutions utilizing Split Federated Learning, ensuring raw patient data remains secure while training robust predictive models.
                  </p>
               </div>

               {/* Right side Tech Stack / Highlights */}
               <div className="w-full lg:w-[40%] shrink-0 flex flex-col gap-4">
                  {['Distributed Federated Learning', 'Retrieval-Augmented Generation (RAG)', 'Large Language Model Agents', 'Predictive Anomaly Detection'].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-pink-500/30 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-[#030108] border border-white/10 flex items-center justify-center text-pink-400 shrink-0">
                           <FiActivity />
                        </div>
                        <span className="text-sm font-semibold text-gray-200 tracking-wide">{item}</span>
                     </div>
                  ))}
               </div>

            </div>
         </motion.div>
      </div>


      {/* ==============================================
          2-COLUMN INTERACTIVE ACCORDION LIST
      ============================================== */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16 pt-10">
        
        {/* Top Header Line */}
       <div className="flex items-center justify-between border-b border-white/20 pb-4 mb-6">
           <span 
             className="text-3xl md:text-5xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 "
             style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive" }}
           >
             Index & Architecture
           </span>
           <span className="hidden md:block">Details & Execution</span>
        </div>

        {/* 🔥 2-COLUMN GRID SYSTEM 🔥 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4 w-full items-start">
          
          {projects.map((project, index) => {
            const isActive = activeId === project.id;
            const indexNumber = (index + 1).toString().padStart(2, '0');

            return (
              <motion.div 
                layout
                key={project.id}
                className="border-b border-white/[0.05] group pb-2"
              >
                {/* ── Standard List Row (Clickable Header) ── */}
                <div 
                  onClick={() => setActiveId(isActive ? null : project.id)}
                  className={`flex items-center justify-between py-5 md:py-6 cursor-pointer transition-all duration-500 px-3 md:px-4 rounded-xl hover:bg-white/[0.02] ${isActive ? 'bg-white/[0.02]' : ''}`}
                >
                  <div className="flex items-center gap-4 md:gap-6">
                     <span className={`font-light text-2xl md:text-3xl transition-colors duration-500 ${isActive ? project.color : 'text-white/20 group-hover:text-white/50'}`}>
                       {indexNumber}
                     </span>
                     
                     <div className="flex flex-col">
                       <h2 className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${isActive ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300' : 'text-white/80 group-hover:text-white'}`}>
                         {project.title}
                       </h2>
                       <div className="flex items-center gap-2 mt-1 opacity-70">
                         <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-pink-400 animate-pulse' : 'bg-gray-600'}`} />
                         <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">{project.category}</span>
                       </div>
                     </div>
                  </div>

                  <motion.div 
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center border transition-all duration-500 ${isActive ? 'bg-pink-500/20 border-pink-500/50 text-pink-300' : 'bg-transparent border-white/10 text-gray-500 group-hover:border-white/30 group-hover:text-white'}`}
                  >
                     <FiArrowDownRight className="text-lg" />
                  </motion.div>
                </div>

                {/* ── Compact Expanded Holographic Detail ── */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layout
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }} 
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pt-2 px-2 md:px-4">
                        
                        <div className="rounded-[2rem_3rem_1.5rem_2.5rem] bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-xl border border-white/5 group-hover:border-pink-500/20 transition-all duration-700 p-6 md:p-8 relative overflow-hidden group/holo">
                           
                           <div className={`absolute -top-10 -left-10 w-40 h-40 opacity-30 blur-3xl animate-pulse ${project.bgGlow}`} />

                           <div className="flex flex-col gap-6 relative z-10">
                             
                             <div className="flex flex-col sm:flex-row gap-5 items-start">
                                <motion.div 
                                   animate={{ y: [-5, 5], rotate: [0, 2, 0] }}
                                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                   className={`relative shrink-0 w-20 h-20 rounded-full bg-[#030108] border border-white/10 shadow-[0_0_30px_rgba(244,114,182,0.15)] flex items-center justify-center ${project.borderGlow}`}
                                >
                                  <div className={`absolute inset-0 bg-current blur-2xl ${project.color} opacity-20`} />
                                  <div className={`text-4xl ${project.color} group-hover/holo:scale-110 transition-transform duration-500`}>{project.icon}</div>
                                </motion.div>

                                <p className="text-sm text-gray-300 leading-relaxed font-light">
                                  {project.desc}
                                </p>
                             </div>

                             <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-5 mt-2">
                                <div className="flex flex-wrap gap-2">
                                 {project.tags.map((tag, i) => (
                                   <span key={i} className={`px-3 py-1.5 text-[9px] font-semibold border rounded-full border-white/5 ${project.tagBg} ${project.tagText}`}>
                                     {tag}
                                   </span>
                                 ))}
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                   <a href={project.github} className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border transition-all text-[10px] font-bold text-white shadow-sm hover:shadow-md border-white/10 hover:border-white/30 bg-white/5`}>
                                     <FiGithub className="text-sm" /> Code
                                   </a>
                                   
                                   <a href={project.live} className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 text-[10px] font-black uppercase tracking-wider ${project.tagText} border border-pink-500/30 hover:border-pink-500 bg-[#030108] hover:bg-pink-500/10 shadow-[0_0_15px_rgba(244,114,182,0.15)]`}>
                                     <FiExternalLink className="text-sm" /> Launch
                                   </a>
                                </div>
                             </div>

                           </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* ── Extra styles for background animations ── */}
      <style dangerouslySetInnerHTML={{__html: `
          @keyframes fluid-1 { 0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; } 50% { border-radius: 60% 40% 30% 70% / 50% 60% 50% 60%; } 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; } }
          @keyframes fluid-2 { 0% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(3deg); } 100% { transform: translateY(0px) rotate(0deg); } }
          @keyframes fluid-3 { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.1); opacity: 0.8; } 100% { transform: scale(1); opacity: 1; } }
          .animate-fluid-1 { animation: fluid-1 10s ease-in-out infinite; }
          .animate-fluid-2 { animation: fluid-2 15s ease-in-out infinite; }
          .animate-fluid-3 { animation: fluid-3 12s ease-in-out infinite; }
      `}} />

    </div>
  );
}