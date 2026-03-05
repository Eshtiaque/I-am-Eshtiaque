import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiArrowLeft, FiGithub, FiExternalLink, FiActivity, FiDatabase, 
  FiArrowDownRight, FiMail, FiLinkedin, FiCommand, FiImage, 
  FiPlus, FiUsers, FiTrendingUp, FiHome, FiSettings,FiHelpCircle, FiFeather,FiCpu, FiMessageSquare
} from 'react-icons/fi';
import { FaRobot, FaBrain, FaWaveSquare, FaPlane, FaProjectDiagram } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';
import { Link } from 'react-router-dom';

export default function AIProjectsPage() {
  const [activeId, setActiveId] = useState(10);

  // ── AI & ML Projects Data (Pink/Purple Theme) ──
  const projects = [
    {
      id: 1,
      title: "Skin Lesion Classification",
      category: "Computer Vision (ViT)",
      desc: "A medical imaging solution utilizing Vision Transformers (ViT) to accurately classify and detect various skin lesions from dermatological datasets.",
      tags: ["ViT", "Classification", "AI", "Jupyter"],
      icon: <FaBrain />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "https://github.com/Eshtiaque/Skin-lesion-classification-vit",
      live: "https://github.com/Eshtiaque/Skin-lesion-classification-vit"
    },
    {
      id: 2,
      title: "People Flow Detection",
      category: "Object Detection",
      desc: "A real-time computer vision application using YOLOv8 to detect, track, and analyze human movement and flow in designated environments.",
      tags: ["YOLOv8", "Computer Vision", "AI"],
      icon: <FiActivity />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "https://github.com/Eshtiaque/People-Flow-Detection",
      live: "https://github.com/Eshtiaque/People-Flow-Detection"
    },
    {
      id: 3,
      title: "Aircraft Maintenance NLP",
      category: "Predictive Analytics",
      desc: "An AI-powered NLP pipeline designed to analyze and process unstructured aircraft maintenance logs to improve operational efficiency.",
      tags: ["NLP", "Machine Learning", "Jupyter"],
      icon: <FaPlane />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "https://github.com/Eshtiaque/Aircraft-Maintenance-NLP",
      live: "https://github.com/Eshtiaque/Aircraft-Maintenance-NLP"
    },
    {
      id: 4,
      title: "Bangla AI Assistant",
      category: "Generative AI",
      desc: "An intelligent conversational agent built specifically for the Bengali language, providing context-aware responses via a live web interface.",
      tags: ["Generative AI", "Python", "Live"],
      icon: <FaRobot />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "https://github.com/Eshtiaque/Bangla-AI-Assistant",
      live: "https://bangla-ai-assistant-sem4qq3wcxpeup9r2eyjbs.streamlit.app/"
    },
    {
      id: 5,
      title: "AI Document Q&A System",
      category: "LLM & RAG",
      desc: "A Retrieval-Augmented Generation (RAG) chatbot capable of reading, processing, and answering complex queries precisely from uploaded documents.",
      tags: ["LLM", "RAG", "Chatbot", "Python"],
      icon: <FiDatabase />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "https://github.com/Eshtiaque/AI-Document-Q-A-System",
      live: "https://github.com/Eshtiaque/AI-Document-Q-A-System"
    },
    {
      id: 6,
      title: "Multi-Agent Instagram Bot",
      category: "Agentic AI & Automation",
      desc: "An automated multi-agent system designed to intelligently manage Instagram interactions, leveraging AI to streamline social media workflows.",
      tags: ["Bot", "AI", "Automation", "Jupyter"],
      icon: <FaRobot />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "https://github.com/Eshtiaque/Multi-Agent-Instagram-bot",
      live: "www.kaggle.com/code/eshtiaqueahmed/instagram-bot"
    },
    {
      id: 7,
      title: "AI Workflow n8n",
      category: "Workflow Automation",
      desc: "An advanced automation workflow built with n8n, orchestrating AI capabilities seamlessly across various nodes and HTML-based interfaces.",
      tags: ["n8n", "Workflow", "Automation"],
      icon: <FiActivity />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "https://github.com/Eshtiaque/AI-workflow-n8n",
      live: "https://github.com/Eshtiaque/AI-workflow-n8n"
    },
    {
      id: 8,
      title: "Emotion Recognition",
      category: "Deep Learning",
      desc: "An AI application dedicated to recognizing and classifying human emotions. It uses deep learning models to extract features and predict affective states.",
      tags: ["Emotion Recognition", "AI", "Jupyter"],
      icon: <FaWaveSquare />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "https://github.com/Eshtiaque/Emotion-Recognition-Application",
      live: "https://github.com/Eshtiaque/Emotion-Recognition-Application"
    },
    {
      id: 9,
      title: "Gmail Automation",
      category: "Task Automation",
      desc: "A specialized automation script designed to streamline email management tasks, enhancing productivity through intelligent processing and sorting.",
      tags: ["Automation", "Workflow", "API"],
      icon: <FaBrain />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "https://github.com/Eshtiaque/Gmail-Automation",
      live: "https://github.com/Eshtiaque/Gmail-Automation"
    },
    {
      id: 10,
      title: "Multi-Tool AI Agent",
      category: "Advanced AI Agents",
      desc: "An advanced AI agent equipped with multiple integrated tools to execute complex, multi-step tasks autonomously through Python orchestration.",
      tags: ["AI Agent", "Python", "Automation"],
      icon: <FaRobot />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "https://github.com/Eshtiaque/Multi-Tool-AI-Agent",
      live: "https://github.com/Eshtiaque/Multi-Tool-AI-Agent"
    },
    {
      id: 11,
      title: "Colab AI Agent",
      category: "Agentic AI",
      desc: "A fundamental AI agent implementation focused on autonomous reasoning and task execution, accessible and runnable via Google Colab environments.",
      tags: ["Jupyter", "AI Agent", "Colab"],
      icon: <FaBrain />,
      color: "text-pink-400",
      bgGlow: "bg-pink-500/20",
      tagBg: "bg-pink-500/10",
      tagText: "text-pink-300",
      github: "https://github.com/Eshtiaque/Ai-Agent",
      live: "https://colab.research.google.com/drive/1RkzkwHzMHIEgzP12osWyU3815WbLbD3z?usp=sharing"
    },
    {
      id: 12,
      title: "Text-to-Speech Converter",
      category: "Audio Processing",
      desc: "A versatile Python-based tool converting written text into natural-sounding speech, deployed with a live interactive web interface.",
      tags: ["Python", "Audio", "Live Link"],
      icon: <FaWaveSquare />,
      color: "text-purple-400",
      bgGlow: "bg-purple-500/20",
      tagBg: "bg-purple-500/10",
      tagText: "text-purple-300",
      github: "https://github.com/Eshtiaque/Text-to-Speech-Converter",
      live: "https://text-to-speech-converter-jrt4b4gvmfpj5guve5igkj.streamlit.app/"
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030108] text-white font-sans overflow-x-hidden pb-10 selection:bg-pink-500/30 selection:text-pink-200">
      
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
         <div className="max-w-full mx-auto px-4 md:px-10 lg:px-8 mt-8 flex justify-between items-center w-full pointer-events-auto">
           <motion.button 
             whileHover={{ x: -5 }}
             whileTap={{ scale: 0.95 }}
             className="flex items-center gap-2 px-5 py-2.5 rounded-full text-gray-400 hover:text-white hover:bg-pink-500/10 hover:border-pink-500/30 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-md group "
           >
             <FiArrowLeft className="text-base group-hover:text-pink-300 transition-colors lg:block md:block hidden" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] mt-[1px] lg:block md:block hidden">Return</span>
           </motion.button>
         </div>
      </div>

      {/* ==============================================
          🔥 BENTO BOX HERO SECTION (IMAGE REPLICA) 🔥 l
      ============================================== */}

      <div className="relative w-full max-lg:min-h-screen lg:h-screen pt-28 max-lg:pt-32 pb-10 flex flex-col items-center max-lg:justify-start lg:justify-center overflow-hidden border-b border-white/5 perspective-1000">
        
        {/* ── BACKGROUND VIDEO ── */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video 
            src="https://res.cloudinary.com/dfthzqfdt/video/upload/v1772674445/14852676_1920_1080_30fps_sm8ef0.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            onCanPlay={(e) => (e.target.playbackRate = 0.5)}
            className="w-full h-full object-cover opacity-80 filter brightness-110 contrast-125" 
          />
        </div>

        {/* ── GLASS OVERLAYS ── */}
        <div className="absolute inset-0 z-10 bg-[#030108]/30 backdrop-blur-[6px] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030108] to-transparent z-10 pointer-events-none" />

        {/* ── FREE-FORM BENTO CANVAS ── */}
        <div className="relative z-20 w-full max-w-[1500px] h-[650px] mx-auto mt-4 origin-center transform xl:scale-95 max-lg:flex max-lg:flex-col max-lg:h-auto max-lg:gap-6 max-lg:px-4 max-lg:pb-20">
           
           {/* ==========================================
               COLUMN 1 (LEFT SIDE BOXES) 
           ========================================== */}
           
           {/* Box 1:  */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
             className="max-lg:order-3 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:h-auto max-lg:bg-black/40 max-lg:backdrop-blur-2xl max-lg:rounded-[2rem] max-lg:p-6 max-lg:border max-lg:border-white/10 absolute top-[0%] left-[0%] w-[24%] h-[18%] p-3 text-white group hover:border-pink-500/30 transition-colors"
           >
              <p className="text-base text-gray-300 mb-0 lg:mb-6 leading-relaxed font-light">
                A Decentralized node unveils secret parameters. Joined by a fearless agent. Architect a highly scalable NLP pipeline using Llama 3 to analyze sentiment in real-time streaming data. Optimize for edge computing.
              </p>
           </motion.div>

           {/* Box 2: Total Views / Stats */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
             className="max-lg:order-5 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:h-auto max-lg:bg-black/40 max-lg:backdrop-blur-2xl max-lg:border max-lg:border-white/10 max-lg:min-h-[200px] absolute top-[43%] left-[22%] w-[8%] h-[28%] p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] text-white lg:flex flex-col justify-between hover:border-purple-500/30 transition-colors group  md:flex hidden"
           >
              <div>
                 <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-purple-400 transition-colors">Total Projects</h4>
                 <div className="text-6xl font-serif font-bold item tracking-tight">08</div>
              </div>
              {/* Mini Chart */}
              <div className="flex items-end justify-between h-10 gap-1.5 mt-2 max-lg:mt-6">
                 {[40, 60, 45, 80, 50, 100, 70].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                       <motion.div 
                         initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.5 + (i*0.1) }}
                         className={`w-full rounded-[4px] ${i === 5 ? 'bg-gradient-to-t from-pink-400 to-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'bg-white/20'}`} 
                       />
                       <span className="text-[7px] font-bold text-gray-500">
                          {['M','T','W','T','F','S','S'][i]}
                       </span>
                    </div>
                 ))}
              </div>
           </motion.div>

           {/* Box 8: System Health */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
             className="max-lg:order-4 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:h-auto max-lg:bg-black/40 max-lg:backdrop-blur-2xl max-lg:rounded-[2rem] max-lg:p-6 max-lg:border max-lg:border-white/10 absolute top-[68%] left-[0%] w-[20%] h-[46%] p-1 rounded-[2rem] text-white flex items-center justify-between hover:border-green-500/30 transition-colors"
           >
              <div>
                 <h4 className="text-[9px] font-bold text-purple-400 uppercase tracking-widest mb-4 lg:mb-1 flex flex-row items-center gap-3 lg:gap-1.5">
                  <div className="relative w-16 h-12 flex items-center justify-center rounded-full border-[3px] border-white/10 border-t-pink-400 border-r-purple-400 transform rotate-45 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                     <span className="transform -rotate-45 text-xs font-bold text-purple-300">98%</span>
                  </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" /> Optimal
                 </h4>
                 <h3 className=" text-base font-light text-white tracking-tight">Accuracy: 98% . Powered by PyTorch, TensorFlow, Numpy, Pandas & LangChain.</h3>
              </div>
           </motion.div>


           {/* ==========================================
               COLUMN 2 (CENTER BOXES) 
           ========================================== */}

           {/* Box 3: Main Title Box (Made ORDER-1 to appear first on mobile) */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
             className="max-lg:order-1 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:h-auto max-lg:bg-black/60 max-lg:backdrop-blur-xl absolute text-center top-[0%] left-[34%] w-[32%] h-[46%] p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-white flex flex-col items-center justify-center overflow-hidden group hover:border-pink-500/30 transition-all"
           >
              {/* Background Image & Overlay */}
              <div className="absolute inset-0 bg-center opacity-40 mix-blend-overlay group-hover:scale-105 group-hover:opacity-50 transition-all duration-1000 max-lg:hidden" />
              <div className="absolute inset-0 max-lg:hidden" />
              
              <div className="relative z-10 flex flex-col items-center justify-center w-full">
                 <h3 
                   className="text-5xl lg:text-8xl font-semibold mb-3 leading-[1.1] text-white drop-shadow-[0_0_20px_rgba(236,72,153,0.4)] transform "
                   style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive" }}
                 >
                   AI & ML <br/> 
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                     Projects.
                   </span>
                 </h3>
                 <p className="text-[10px] lg:text-xs text-gray-300 mt-2 leading-relaxed font-light drop-shadow-md max-w-[80%] mx-auto">
                   A centralized vault of my neural architectures and machine learning models.
                 </p>
              </div>
           </motion.div>


           {/* Box 4: Tech Stack Carousel */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
             className="max-lg:order-2 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:h-[120px] max-lg:bg-black/40 max-lg:backdrop-blur-2xl absolute top-[80%] left-[34%] w-[32%] h-[16%] p-6 rounded-[2rem] text-white hover:border-purple-500/30 transition-colors overflow-hidden flex flex-col justify-center"
           >
              {/* ── CONTINUOUS SEAMLESS CAROUSEL ── */}
              <div className="relative w-full overflow-hidden flex items-center flex-1">
                 
                 {/* Fade edges */}
                 <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#030108] max-lg:from-transparent to-transparent z-20 pointer-events-none" />
                 <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#030108] max-lg:from-transparent to-transparent z-20 pointer-events-none" />

                 <motion.div 
                   className="flex items-center gap-4 w-max"
                   animate={{ x: ["0%", "-50%"] }} 
                   transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                 >
                    {/* First Set */}
                    <div className="flex items-center gap-4">
                       {[
                         { name: "Machine Learning", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30" },
                         { name: "Deep Learning", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
                         { name: "Neural Networks", color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30" },
                         { name: "LLMs", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30" },
                         { name: "CNN", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30" },
                         { name: "ViT", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" },
                         { name: "RAG", color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/30" },
                       ].map((tech, index) => (
                         <div key={`set1-${index}`} className={`shrink-0 px-4 py-2 rounded-full border flex items-center justify-center gap-2 ${tech.bg} ${tech.border} shadow-sm`}>
                            <span className={`w-1.5 h-1.5 rounded-full bg-current ${tech.color} animate-pulse`} />
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${tech.color} whitespace-nowrap`}>{tech.name}</span>
                         </div>
                       ))}
                    </div>

                    {/* Second Set */}
                    <div className="flex items-center gap-4 pr-4">
                       {[
                         { name: "Machine Learning", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30" },
                         { name: "Deep Learning", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
                         { name: "Neural Networks", color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30" },
                         { name: "LLMs", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30" },
                         { name: "CNN", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30" },
                         { name: "ViT", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" },
                         { name: "RAG", color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/30" },
                       ].map((tech, index) => (
                         <div key={`set2-${index}`} className={`shrink-0 px-4 py-2 rounded-full border flex items-center justify-center gap-2 ${tech.bg} ${tech.border} shadow-sm`}>
                            <span className={`w-1.5 h-1.5 rounded-full bg-current ${tech.color} animate-pulse`} />
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${tech.color} whitespace-nowrap`}>{tech.name}</span>
                         </div>
                       ))}
                    </div>
                 </motion.div>
              </div>
           </motion.div>

           {/* ── OUTSIDE SCROLL ARROW ── */}
           <motion.div 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
             className="max-lg:order-10 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:mt-4 absolute top-[96%] left-[34%] w-[32%] flex items-center justify-center mt-0"
           >
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] group-hover:text-pink-400 transition-colors">Scroll to Explore</span>
                 <motion.div 
                   animate={{ y: [0, 5, 0] }} 
                   transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                   className="w-8 h-8 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center group-hover:border-pink-500/50 transition-colors"
                 >
                   <FiArrowDownRight className="text-sm text-gray-300 group-hover:text-pink-400 transition-colors rotate-45" />
                 </motion.div>
              </div>
           </motion.div>

           {/* ==========================================
               COLUMN 3 (RIGHT BOXES) 
           ========================================== */}
           
           {/* Total Projects 08 (Rotated Box) */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}
             className="max-lg:order-6 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:rotate-0 max-lg:w-full max-lg:py-10 max-lg:bg-black/40 max-lg:backdrop-blur-xl max-lg:rounded-[2rem] absolute top-[30%] rotate-90 left-[70%] w-[20%] text-white flex justify-center items-center overflow-hidden hover:border-pink-500/30 transition-colors group cursor-pointer"
           >
              <div>
                 <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-purple-400 transition-colors text-center lg:text-left">Total Projects</h4>
                 <div className="text-6xl font-serif font-bold item tracking-tight text-center lg:text-left">08</div>
              </div>
           </motion.div>
          
           {/* Box 6: Explore / AI Model Zoo (5 Icons) */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
             className="max-lg:order-7 max-lg:relative max-lg:top-auto max-lg:right-auto max-lg:w-full max-lg:h-auto max-lg:p-6 max-lg:mb-4 absolute top-[0%] right-[1%] w-[3%] h-[48%] bg-black/40 backdrop-blur-2xl p-1 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flex flex-col items-center justify-between hover:border-pink-500/30 transition-colors"
           >
              <div className="w-full flex flex-col items-center text-center mt-4 shrink-0 max-lg:mt-0">
                 
                 {/* ── VERTICAL ICON COLUMN (5 Icons) ── */}
                 <div className="flex flex-col gap-3 items-center justify-center mb-1 max-lg:flex-row max-lg:gap-6">
                    {/* 1. Data Pipeline Icon (Pink) */}
                    <div className="w-8 h-8 flex items-center justify-center text-pink-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.6)] hover:scale-110 transition-transform cursor-pointer">
                      <FiDatabase className="text-2xl" />
                    </div>
                    {/* 2. Compute/GPU Icon (Purple) */}
                    <div className="w-10 h-10 flex items-center justify-center text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.6)] hover:scale-110 transition-transform cursor-pointer">
                      <FiCpu className="text-2xl" />
                    </div>
                    {/* 3. Cognitive Models Icon (Pink) */}
                    <div className="w-8 h-8 flex items-center justify-center text-pink-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.6)] hover:scale-110 transition-transform cursor-pointer">
                      <FaBrain className="text-2xl" />
                    </div>
                    {/* 4. Neural Pattern Icon (Purple) */}
                    <div className="w-8 h-8 flex items-center justify-center text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.6)] hover:scale-110 transition-transform cursor-pointer">
                      <FaWaveSquare className="text-2xl" />
                    </div>
                    {/* 5. Model Training Icon (Pink) */}
                    <div className="w-8 h-8 flex items-center justify-center text-pink-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.6)] hover:scale-110 transition-transform cursor-pointer">
                      <FiTrendingUp className="text-2xl" />
                    </div>
                 </div>
              </div>
           </motion.div>

           {/* Box 10: Quick Controls */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}
             className="max-lg:order-8 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:rotate-0 max-lg:w-full max-lg:h-[80px] max-lg:bg-black/40 max-lg:backdrop-blur-xl absolute top-[50%] rotate-45 left-[70%] w-[12%] h-[15%] rounded-[2rem] text-white flex justify-around items-center"
           >
              <div className="flex flex-col items-center gap-1.5 cursor-pointer group rotate-90 max-lg:rotate-0">
                 <div className="w-9 h-5 bg-pink-500 rounded-full flex items-center p-1 shadow-[0_0_10px_rgba(236,72,153,0.5)] transition-colors">
                    <div className="w-3.5 h-3.5 bg-white rounded-full translate-x-4 transition-transform shadow-md" />
                 </div>
                 <span className="text-[8px] font-bold text-gray-400 group-hover:text-pink-400 transition-colors">AUTO-SCALE</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col items-center gap-1.5 cursor-pointer group rotate-0">
                 <div className="w-9 h-5 bg-white/20 rounded-full flex items-center p-1 shadow-inner transition-colors">
                    <div className="w-3.5 h-3.5 bg-gray-400 rounded-full transition-transform shadow-md group-hover:bg-white" />
                 </div>
                 <span className="text-[8px] font-bold text-gray-500 group-hover:text-white transition-colors">DEV MODE</span>
              </div>
           </motion.div>

           {/* Box 7: Collaborate */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
             className="max-lg:order-9 max-lg:relative max-lg:bottom-auto max-lg:right-auto max-lg:w-full max-lg:h-auto max-lg:bg-black/40 max-lg:backdrop-blur-xl max-lg:rounded-[2rem] max-lg:p-6 max-lg:text-center absolute bottom-[0%] text-right right-[0%] w-[24%] h-[18%] p-3 text-white group hover:border-pink-500/30 transition-colors"
           >
              <p className="text-base text-gray-300 mb-6 leading-relaxed font-light">
                A Decentralized node unveils secret parameters. Joined by a fearless agent. Architect a highly scalable NLP pipeline using Llama 3 to analyze sentiment in real-time streaming data. Optimize for edge computing.
              </p>
              <div className="flex -space-x-2.5 justify-end max-lg:justify-center">
                 {[1,2,3,4,5].map((i) => (
                   <div key={i} className={`w-10 h-8 rounded-full border-2 border-[#030108] shadow-md overflow-hidden flex items-center justify-center ${i===1?'bg-pink-500/20 text-pink-400':i===2?'bg-blue-500/20 text-blue-400':i===3?'bg-purple-500/20 text-purple-400':i===4?'bg-green-500/20 text-green-400':'bg-yellow-500/20 text-yellow-400'}`}>
                      <FaRobot className="text-xs" />
                   </div>
                 ))}
              </div>
           </motion.div>

        </div>
      </div>


      {/* ==============================================
          🔥 ABOUT THE ARCHITECTURE SECTION 🔥
      ============================================== */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16 pt-24 pb-10">
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2.5rem]  backdrop-blur-2xl  p-8 md:p-14 lg:p-20 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
         >
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center">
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
               <div className="flex-1">
                  <div className="inline-flex items-center gap-2 mb-4">
                     <span className="w-8 h-[1px] bg-pink-500" />
                     <span className="text-pink-400 text-[10px] font-bold uppercase tracking-[0.2em]">Project Overview</span>
                  </div>
                  <h2 className="text-3xl md:text-6xl font-extrabold text-white mb-6 leading-tight" style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive" }}>
                     Pioneering <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">Next-Gen</span> <br/> Cognitive Systems.
                  </h2>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                     This repository serves as a centralized hub for my advanced research and implementations in Artificial Intelligence. It encompasses a wide spectrum of technologies, from creating highly responsive <strong className="text-gray-200">Generative NLP models</strong> to architecting complex <strong className="text-gray-200">Agentic Healthcare workflows</strong>.
                  </p>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                     A major focus of this initiative is developing <strong className="text-gray-200">Privacy-Preserving Computer Vision</strong> solutions utilizing Split Federated Learning, ensuring raw patient data remains secure while training robust predictive models.
                  </p>
               </div>
               

               
            </div>
         </motion.div>
      </div>


      {/* ==============================================
          2-COLUMN INTERACTIVE ACCORDION LIST
      ============================================== */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-4 md:px-10 lg:px-12 pt-10">
        
       <div className="flex items-center justify-between border-b border-white/20 pb-4 mb-6">
           <span 
             className="text-3xl md:text-6xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 "
             style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive" }}
           >
             Index & Architecture.
           </span>
           <span className="hidden md:block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
             Details & Execution
           </span>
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

      {/* ==============================================
          🔥 CONTACT / ENDING SECTION 🔥
      ============================================== */}
  <div className="relative z-30 w-full pt-20 pb-8 flex justify-center items-center">
         
         {/* ── Background Horizontal Lines  ── */}
         
         <div className="absolute top-[35%] left-1/2 -translate-x-1/2 z-0 pointer-events-none">
            <hr className="w-[1280px] max-w-[100vw] border-t border-pink-400/40" />
         </div>
        
         <div className="absolute top-[75%] left-1/2 -translate-x-1/2 z-0 pointer-events-none">
            <hr className="w-[1280px] max-w-[100vw] border-t border-pink-400/40" />
         </div>

         {/* ── Contact Box (Glass Effect) ── */}
  <div className="relative z-10 w-full max-w-3xl mx-auto px-4 md:px-10 text-center">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="relative flex flex-col items-center p-8 md:p-12 rounded-3xl border border-white/5 bg-[#030108]/60 backdrop-blur-xl shadow-[0_0_30px_rgba(236,72,153,0.05)]"
            >
               {/* Subtle elegant glow behind */}
               <div className="absolute inset-0 bg-pink-500/5 rounded-3xl blur-2xl pointer-events-none" />
               
               {/* Minimal top indicator */}
               <div className="w-10 h-[2px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent mb-6 opacity-80" />

               {/* Signature Style Title */}
               <h2 className="text-4xl md:text-6xl font-semibold text-white mb-4 tracking-tight z-10" style={{ fontFamily: "'Great Vibes', 'Caveat', 'Brush Script MT', cursive" }}>
                  Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Collaborate ? ....</span>
               </h2>
               
               <p className="text-gray-400 text-sm md:text-base font-light max-w-lg mb-8 z-10">
                  Whether you have a groundbreaking idea or need an advanced AI solution, let's connect and build something exceptional.
               </p>

               <div className="flex flex-col sm:flex-row items-center gap-4 z-10">
                  <Link to={'/hire'}>
                  <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-100 text-sm font-medium transition-all hover:shadow-[0_0_20px_rgba(236,72,153,0.15)] hover:-translate-y-0.5">
                     <FiMail className="text-base" /> Send an Email
                  </button>
                  </Link>
                  <a 
  href="https://www.linkedin.com/in/eshtiaque-ahmed/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-400 hover:text-white text-sm font-medium transition-all"
>
  <FiLinkedin className="text-base text-blue-400" /> View LinkedIn
</a>
               </div>
            </motion.div>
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