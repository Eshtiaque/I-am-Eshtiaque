import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiArrowLeft, FiGithub, FiExternalLink, FiActivity, FiDatabase, 
  FiArrowDownRight, FiMail, FiLinkedin, FiCommand, FiImage, 
  FiPlus, FiUsers, FiTrendingUp, FiHome, FiSettings, FiFeather, FiMessageSquare
} from 'react-icons/fi';
import { FaRobot, FaBrain, FaWaveSquare, FaPlane, FaProjectDiagram } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

export default function AIProjectsPage() {
  const [activeId, setActiveId] = useState(10);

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
    },
    {
      id: 7,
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
      id: 8,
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
         <div className="max-w-full mx-auto px-4 md:px-10 lg:px-16 mt-8 flex justify-between items-center w-full pointer-events-auto">
           <motion.button 
             whileHover={{ x: -5 }}
             whileTap={{ scale: 0.95 }}
             className="flex items-center gap-2 px-5 py-2.5 rounded-full text-gray-400 hover:text-white hover:bg-pink-500/10 hover:border-pink-500/30 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-md group "
           >
             <FiArrowLeft className="text-base group-hover:text-pink-300 transition-colors" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] mt-[1px]">Return</span>
           </motion.button>
         </div>
      </div>

      {/* ==============================================
          🔥 BENTO BOX HERO SECTION (IMAGE REPLICA) 🔥
      ============================================== */}

      <div className="relative w-full h-screen pt-28 pb-10 flex flex-col items-center justify-center overflow-hidden border-b border-white/5 perspective-1000">
        
        {/* ── BACKGROUND VIDEO ── */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video 
            src="/public/video/14852676_1920_1080_30fps.mp4" 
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

        {/* ── FREE-FORM BENTO CANVAS (Absolute Positioning) ── */}
        {/* এই কন্টেইনারটি একটি ক্যানভাস। এর ভেতরের বক্সগুলো absolute পজিশনে আছে। */}
        <div className="relative z-20 w-full max-w-[14500px] h-[650px] mx-auto mt-4 origin-center transform xl:scale-95">
           
           {/* ==========================================
               COLUMN 1 (LEFT SIDE BOXES) 
           ========================================== */}
           
           {/* Box 1: Write a Prompt */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
             className="absolute top-[0%] left-[0%] w-[24%] h-[28%] bg-black/40 backdrop-blur-2xl p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flex flex-col justify-between group hover:border-pink-500/30 transition-colors"
           >
              <div className="flex justify-between items-start mb-4">
                 <h3 className="font-serif text-2xl lg:text-3xl font-bold tracking-tight">Initialize query</h3>
                 <FiExternalLink className="text-gray-400 group-hover:text-pink-400 transition-colors text-lg" />
              </div>
              <div className="flex flex-col justify-end flex-1">
                 <p className="text-xs text-gray-300 mb-4 leading-relaxed font-light line-clamp-3">
                   e.g. A decentralized node unveils secret parameters. Joined by a fearless agent...
                 </p>
                 {/* <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-gray-400 text-xs">What's your objective?</span>
                    <button className="flex items-center gap-1.5 bg-white/10 hover:bg-pink-500/20 px-3 py-1.5 rounded-full text-[10px] font-bold text-white transition-colors border border-white/5">
                      <FiCommand className="text-xs text-pink-400" /> Enter
                    </button>
                 </div> */}
              </div>
           </motion.div>

           {/* Box 2: Total Views / Stats */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
             className="absolute top-[43%] left-[16%] w-[16%] h-[28%] bg-black/40 backdrop-blur-2xl p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flex flex-col justify-between hover:border-purple-500/30 transition-colors group"
           >
              <div>
                 <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-purple-400 transition-colors">Total Operations</h4>
                 <div className="text-3xl font-serif font-bold tracking-tight">1,682,122</div>
              </div>
              {/* Mini Chart */}
              <div className="flex items-end justify-between h-10 gap-1.5 mt-2">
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
             className="absolute top-[74%] left-[0%] w-[16%] h-[26%] bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-2xl p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flex items-center justify-between hover:border-green-500/30 transition-colors"
           >
              <div>
                 <h4 className="text-[9px] font-bold text-green-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" /> Optimal
                 </h4>
                 <h3 className="font-serif text-xl font-bold text-white tracking-tight">System Health</h3>
              </div>
              {/* Circle Progress Indicator */}
              <div className="relative w-12 h-12 flex items-center justify-center rounded-full border-[3px] border-white/10 border-t-green-400 border-r-green-400 transform rotate-45 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                 <span className="transform -rotate-45 text-xs font-bold text-green-300">98%</span>
              </div>
           </motion.div>


           {/* ==========================================
               COLUMN 2 (CENTER BOXES) 
           ========================================== */}

           {/* Box 3: Main Featured Cover */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
             className="absolute text-center top-[0%] left-[34%] w-[32%] h-[46%] bg-black/60 backdrop-blur-xl p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 text-white flex flex-col justify-end overflow-hidden group hover:border-pink-500/30 transition-all"
           >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-overlay group-hover:scale-105 group-hover:opacity-60 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030108] via-[#030108]/60 to-transparent" />
              
              <div className="relative z-10">
                 <h4 className="text-[9px] font-bold text-pink-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                   <FiActivity className="animate-pulse" /> Live Execution
                 </h4>
                 <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-2 leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">Nexus of Desire<br/>and Darkness</h3>
                 <p className="text-[10px] text-gray-300 mb-4 leading-relaxed font-light drop-shadow-md line-clamp-2">
                   The execution of two autonomous neural networks accidentally resulted in an unprompted generative state.
                 </p>
                 <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 hover:bg-pink-500 hover:border-pink-500 transition-all w-max shadow-lg">
                   <FiArrowDownRight className="text-base -rotate-90" /> Continue execution
                 </button>
              </div>
           </motion.div>

           {/* Box 9: Live Terminal / Logs */}
           {/* <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
             className="absolute top-[49%] left-[34%] w-[32%] h-[18%] bg-[#030108]/80 backdrop-blur-2xl p-5 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.6)] border border-white/5 text-green-400 font-mono text-[9px] sm:text-[10px] flex flex-col gap-1.5 overflow-hidden"
           >
              <p className="opacity-60">{">"} Initializing neural nodes...</p>
              <p className="opacity-80">{">"} Establishing secure connection [OK]</p>
              <p className="opacity-100">{">"} Compiling parameters (1.4s)</p>
              <p className="text-white flex items-center gap-1">{">"} Awaiting prompt <span className="w-1.5 h-3 bg-green-400 animate-ping shadow-[0_0_8px_rgba(74,222,128,0.8)]" /></p>
           </motion.div> */}

           {/* Box 4: My Stories / Architectures Carousel */}
           {/* Box 4: My Stories / Architectures Carousel */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
             className="absolute top-[70%] left-[34%] w-[32%] h-[30%]  backdrop-blur-2xl p-6 rounded-[2rem]   text-white hover:border-purple-500/30 transition-colors overflow-hidden"
           >
              <div className="flex justify-between items-center mb-4 relative z-20">
    
                 {/* <div className="w-6 h-6 rounded-full border border-white/20 bg-white/5 flex items-center justify-center cursor-pointer hover:bg-pink-500/20 hover:border-pink-500 transition-all text-white">
                   <FiPlus className="text-sm" />
                 </div> */}
              </div>
              
              {/* ── ANIMATED CAROUSEL WRAPPER ── */}
              <div className="relative w-full h-[100px] flex items-end justify-center">
                 
                 {/* Framer Motion Container for continuous sliding */}
                 <motion.div 
                   className="flex items-end gap-3 absolute left-0"
                   // Move left by the width of one card + gap, then reset instantly to create an infinite loop
                   animate={{ x: [0, -97] }} 
                   transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                 >
                    
                    {/* Card 1 */}
                    <div className="w-[85px] h-[95px] shrink-0 rounded-[1rem] bg-black p-2 flex flex-col justify-end relative overflow-hidden border border-white/10 group">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" />
                       <div className="relative z-10 text-white">
                         <div className="text-[6px] uppercase font-bold text-gray-400 mb-0.5">Yesterday</div>
                         <div className="text-[9px] font-serif font-bold leading-tight">The Fractured Node</div>
                       </div>
                    </div>

                    {/* Card 2 (Center Active Style) */}
                    <div className="w-[100px] h-[105px] shrink-0 rounded-[1rem] bg-black p-2 flex flex-col justify-end relative overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.3)] border border-purple-500/50 z-10 group">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                       <div className="relative z-10 text-white">
                         <div className="text-[7px] uppercase font-bold text-purple-300 mb-0.5">Yesterday</div>
                         <div className="text-[11px] font-serif font-bold leading-tight drop-shadow-md">The Ghosts of Variables</div>
                       </div>
                    </div>

                    {/* Card 3 */}
                    <div className="w-[85px] h-[95px] shrink-0 rounded-[1rem] bg-black p-2 flex flex-col justify-end relative overflow-hidden border border-white/10 group">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-50 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" />
                       <div className="relative z-10 text-white">
                         <div className="text-[6px] uppercase font-bold text-gray-400 mb-0.5">Yesterday</div>
                         <div className="text-[9px] font-serif font-bold leading-tight">Bonds of the System</div>
                       </div>
                    </div>

                    {/* Card 4 (Duplicate of Card 1 to make the loop seamless) */}
                    <div className="w-[85px] h-[95px] shrink-0 rounded-[1rem] bg-black p-2 flex flex-col justify-end relative overflow-hidden border border-white/10 group">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" />
                       <div className="relative z-10 text-white">
                         <div className="text-[6px] uppercase font-bold text-gray-400 mb-0.5">Yesterday</div>
                         <div className="text-[9px] font-serif font-bold leading-tight">The Fractured Node</div>
                       </div>
                    </div>

                    {/* Card 5 (Duplicate of Card 2 for seamless loop) */}
                    <div className="w-[100px] h-[105px] shrink-0 rounded-[1rem] bg-black p-2 flex flex-col justify-end relative overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.3)] border border-purple-500/50 z-10 group">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                       <div className="relative z-10 text-white">
                         <div className="text-[7px] uppercase font-bold text-purple-300 mb-0.5">Yesterday</div>
                         <div className="text-[11px] font-serif font-bold leading-tight drop-shadow-md">The Ghosts of Variables</div>
                       </div>
                    </div>

                 </motion.div>
                 
                 {/* Fade edges to make the slider look like it's emerging from the glass */}
                 <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#111111]/80 to-transparent z-20 pointer-events-none" />
                 <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#111111]/80 to-transparent z-20 pointer-events-none" />

              </div>
           </motion.div>


           {/* ==========================================
               COLUMN 3 (RIGHT BOXES) 
           ========================================== */}

           {/* Box 5: Generate an Image */}
           {/* <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
             className="absolute top-[0%] right-[1%] w-[16%] h-[25%] bg-black/20 backdrop-blur-xl rounded-2xl  shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/10 border-dashed text-center flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 hover:border-pink-500/50 transition-all group"
           >
              <video 
            src="/public/video/14852676_1920_1080_30fps.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            onCanPlay={(e) => (e.target.playbackRate = 0.5)}
            className="w-full h-full object-cover rounded-2xl border-pink-300 border opacity-80 filter brightness-110 contrast-125" 
          />
           </motion.div> */}

           {/* Box 6: Explore */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
             className="absolute top-[0%] right-[1%] w-[12%] h-[48%] bg-black/40 backdrop-blur-2xl p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flx flex-col items-center justify-between hover:border-pink-500/30 transition-colors"
           >
              <div className="w-[%]">
                 <div className="w-7 h-7 rounded-full bg-pink-500/20 border border-pink-500/50 flex items-center justify-center text-pink-400 mb-3 shadow-[0_0_10px_rgba(236,72,153,0.3)]">
                   <FaBrain className="text-[10px]" />
                 </div>
                 <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">12 New Models</h4>
                 <h3 className="font-serif text-lg xl:text-xl font-bold tracking-tight leading-tight">Explore new<br/>exciting spaces</h3>
              </div>
              <div className="w-[40%] flex flex-col gap-2 relative">
                 <div className="w-full h-16 rounded-xl bg-gradient-to-br from-purple-900 to-black border border-white/20 shadow-md transform rotate-3 absolute top-0 right-0 z-10" />
                 <div className="w-full h-16 rounded-xl bg-gradient-to-br from-pink-900 to-black border border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.2)] transform -rotate-6 relative z-20 mt-3 ml-2 p-2 flex flex-col justify-end">
                    <span className="text-white text-[7px] font-bold">Amulet of Desire...</span>
                    <span className="text-pink-300 text-[5px]">AI generated model</span>
                 </div>
              </div>
           </motion.div>

           {/* Box 10: Quick Controls */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}
             className="absolute top-[40%] left-[70%] w-[12%] h-[15%] bg-black/40 backdrop-blur-2xl p-5 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flex justify-around items-center"
           >
              <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
                 <div className="w-9 h-5 bg-pink-500 rounded-full flex items-center p-1 shadow-[0_0_10px_rgba(236,72,153,0.5)] transition-colors">
                    <div className="w-3.5 h-3.5 bg-white rounded-full translate-x-4 transition-transform shadow-md" />
                 </div>
                 <span className="text-[8px] font-bold text-gray-400 group-hover:text-pink-400 transition-colors">AUTO-SCALE</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
                 <div className="w-9 h-5 bg-white/20 rounded-full flex items-center p-1 shadow-inner transition-colors">
                    <div className="w-3.5 h-3.5 bg-gray-400 rounded-full transition-transform shadow-md group-hover:bg-white" />
                 </div>
                 <span className="text-[8px] font-bold text-gray-500 group-hover:text-white transition-colors">DEV MODE</span>
              </div>
           </motion.div>

           {/* Box 7: Collaborate */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
             className="absolute top-[77%] right-[5%] w-[16%] h-[23%] bg-black/40 backdrop-blur-2xl p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 text-white flex flex-col justify-between hover:border-blue-500/30 transition-colors group"
           >
              <div className="flex justify-between items-start mb-4">
                 <h3 className="font-serif text-lg font-bold tracking-tight w-1/2">Collaborate <br/>other agents</h3>
                 <button className="bg-white/10 border border-white/20 text-white px-3 py-2 rounded-full text-[10px] font-bold flex items-center gap-1.5 hover:bg-white hover:text-black transition-all shadow-lg">
                   <FiPlus /> Invite
                 </button>
              </div>
              <div className="flex -space-x-2.5">
                 {[1,2,3,4,5].map((i) => (
                   <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#030108] shadow-md overflow-hidden flex items-center justify-center ${i===1?'bg-pink-500/20 text-pink-400':i===2?'bg-blue-500/20 text-blue-400':i===3?'bg-purple-500/20 text-purple-400':i===4?'bg-green-500/20 text-green-400':'bg-yellow-500/20 text-yellow-400'}`}>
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

            <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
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
               // Glass Blur ইফেক্টের জন্য bg-[#030108]/60 এবং backdrop-blur-xl দেওয়া হয়েছে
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
                  <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-100 text-sm font-medium transition-all hover:shadow-[0_0_20px_rgba(236,72,153,0.15)] hover:-translate-y-0.5">
                     <FiMail className="text-base" /> Send an Email
                  </button>
                  <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-400 hover:text-white text-sm font-medium transition-all">
                     <FiLinkedin className="text-base text-blue-400" /> View LinkedIn
                  </button>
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