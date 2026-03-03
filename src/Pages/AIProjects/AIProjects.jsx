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
         <div className="max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16 mt-8 flex justify-between items-center w-full pointer-events-auto">
           <motion.button 
             whileHover={{ x: -5 }}
             whileTap={{ scale: 0.95 }}
             className="flex items-center gap-2 px-5 py-2.5 rounded-full text-gray-400 hover:text-white hover:bg-pink-500/10 hover:border-pink-500/30 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-md group bg-white/[0.03] border border-white/10"
           >
             <FiArrowLeft className="text-base group-hover:text-pink-300 transition-colors" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] mt-[1px]">Return</span>
           </motion.button>
         </div>
      </div>

      {/* ==============================================
          🔥 BENTO BOX HERO SECTION (IMAGE REPLICA) 🔥
      ============================================== */}
      <div className="relative w-full min-h-[110vh] pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden border-b border-white/5 perspective-1000">
        
        {/* ── BACKGROUND VIDEO ── */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video 
            src="/public/video/15371365_1920_1080_30fps.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            onCanPlay={(e) => (e.target.playbackRate = 0.5)}
            className="w-full h-full object-cover opacity-80 filter brightness-110 contrast-125" 
          />
        </div>

        {/* ── GLASS OVERLAYS ── */}
        {/* Light frosted overlay to match the image's vibrant but soft background feel */}
        <div className="absolute inset-0 z-10 bg-[#030108]/20 backdrop-blur-[6px] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030108] to-transparent z-10 pointer-events-none" />

        {/* ── FLOATING SIDEBAR (Like in the image) ── */}
        <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 z-30 flex-col gap-6 py-8 px-4 rounded-full bg-white/20 backdrop-blur-3xl border border-white/40 shadow-[0_10px_40px_rgba(0,0,0,0.3)] text-gray-800">
           <FiHome className="text-2xl cursor-pointer hover:text-pink-500 transition-colors" />
           <FiFeather className="text-2xl cursor-pointer hover:text-pink-500 transition-colors" />
           <FiActivity className="text-2xl text-pink-500 cursor-pointer drop-shadow-md" />
           <FiImage className="text-2xl cursor-pointer hover:text-pink-500 transition-colors" />
           <FiMessageSquare className="text-2xl cursor-pointer hover:text-pink-500 transition-colors" />
           <FiSettings className="text-2xl cursor-pointer hover:text-pink-500 transition-colors" />
        </div>

        {/* ── BENTO GRID CONTAINER ── */}
        <div className="relative z-20 max-w-[1250px] w-full px-4 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
           
           {/* ── COLUMN 1 (Left) ── */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Box 1: Write a Prompt */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="bg-white/85 backdrop-blur-3xl p-8 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/50 text-gray-900 flex flex-col justify-between h-[340px]"
              >
                 <div className="flex justify-between items-start">
                    <h3 className="font-serif text-3xl font-bold text-gray-800 tracking-tight">Initialize query</h3>
                    <FiExternalLink className="text-gray-400 text-xl" />
                 </div>
                 <div>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed font-medium">
                      e.g. A decentralized node unveils secret parameters. Joined by a fearless agent, and an ancient protocol, he rallies against the vile errors in the Sci-Fi network.
                    </p>
                    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                       <span className="text-gray-400 text-sm">What's your objective?</span>
                       <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-xs font-bold text-gray-600 transition-colors">
                         <FiCommand /> Enter
                       </button>
                    </div>
                 </div>
              </motion.div>

              {/* Box 2: Total Views / Stats */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="bg-white/85 backdrop-blur-3xl p-8 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/50 text-gray-900"
              >
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total Operations</h4>
                 <div className="text-4xl font-serif font-bold text-gray-800 mb-6">1,682,122</div>
                 {/* Mini Chart */}
                 <div className="flex items-end justify-between h-12 gap-2">
                    {[40, 60, 45, 80, 50, 100, 70].map((h, i) => (
                       <div key={i} className="flex flex-col items-center gap-2 flex-1">
                          <motion.div 
                            initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.5 + (i*0.1) }}
                            className={`w-full rounded-md ${i === 5 ? 'bg-gradient-to-t from-pink-400 to-purple-500' : 'bg-gray-200'}`} 
                          />
                          <span className="text-[8px] font-bold text-gray-400">
                             {['M','T','W','T','F','S','S'][i]}
                          </span>
                       </div>
                    ))}
                 </div>
              </motion.div>
           </div>

           {/* ── COLUMN 2 (Center) ── */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Box 3: Main Featured Cover */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="relative bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 p-8 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/20 text-white h-[400px] flex flex-col justify-end overflow-hidden group"
              >
                 {/* Abstract image replacement overlay */}
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                 
                 <div className="relative z-10">
                    <h4 className="text-[10px] font-bold text-pink-300 uppercase tracking-widest mb-2">Yesterday at 9:32AM</h4>
                    <h3 className="font-serif text-3xl font-bold mb-3 leading-tight text-white drop-shadow-lg">Nexus of Desire<br/>and Darkness</h3>
                    <p className="text-xs text-gray-300 mb-6 leading-relaxed opacity-90">
                      The execution of two autonomous neural networks accidentally resulted in an unprompted generative state.
                    </p>
                    <button className="bg-white text-gray-900 px-5 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors w-max shadow-lg">
                      <FiArrowDownRight className="text-lg -rotate-90" /> Continue execution
                    </button>
                 </div>
              </motion.div>

              {/* Box 4: My Stories / Architectures Carousel */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="bg-white/85 backdrop-blur-3xl p-8 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/50 text-gray-900"
              >
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="font-serif text-2xl font-bold text-gray-800">My architectures</h3>
                    <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-100">
                      <FiPlus className="text-gray-600" />
                    </div>
                 </div>
                 
                 {/* Mini Carousel Cards */}
                 <div className="flex gap-4 overflow-hidden">
                    <div className="w-[110px] h-[150px] shrink-0 rounded-2xl bg-gradient-to-b from-red-900 to-black p-3 flex flex-col justify-end relative overflow-hidden shadow-inner">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-50" />
                       <div className="relative z-10 text-white">
                         <div className="text-[7px] uppercase font-bold opacity-70 mb-1">Yesterday</div>
                         <div className="text-xs font-serif font-bold leading-tight">The Fractured Node</div>
                       </div>
                    </div>
                    <div className="w-[120px] h-[160px] shrink-0 rounded-2xl bg-gradient-to-b from-blue-900 to-black p-3 flex flex-col justify-end relative overflow-hidden shadow-2xl -mt-2 border-2 border-white/20">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-60" />
                       <div className="relative z-10 text-white">
                         <div className="text-[7px] uppercase font-bold text-blue-200 mb-1">Yesterday</div>
                         <div className="text-sm font-serif font-bold leading-tight drop-shadow-md">The Ghosts of Variables</div>
                       </div>
                    </div>
                    <div className="w-[110px] h-[150px] shrink-0 rounded-2xl bg-gradient-to-b from-gray-500 to-gray-900 p-3 flex flex-col justify-end relative overflow-hidden shadow-inner">
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-50" />
                       <div className="relative z-10 text-white">
                         <div className="text-[7px] uppercase font-bold opacity-70 mb-1">Yesterday</div>
                         <div className="text-xs font-serif font-bold leading-tight">Bonds of the System</div>
                       </div>
                    </div>
                 </div>
                 
                 {/* Carousel Dots */}
                 <div className="flex justify-center gap-1.5 mt-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    <span className="w-4 h-1.5 rounded-full bg-gray-800"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                 </div>
              </motion.div>
           </div>

           {/* ── COLUMN 3 (Right) ── */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Box 5: Generate an Image */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="bg-white/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.15)] border border-white/60 text-center flex flex-col items-center justify-center h-[180px] cursor-pointer hover:bg-white/60 transition-colors"
              >
                 <FiImage className="text-4xl text-gray-100 drop-shadow-sm mb-3" />
                 <span className="text-gray-100 font-bold text-sm tracking-wide drop-shadow-sm">Generate an instance</span>
              </motion.div>

              {/* Box 6: Explore */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                className="bg-white/85 backdrop-blur-3xl p-6 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/50 text-gray-900 flex items-center justify-between"
              >
                 <div className="w-[50%]">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white mb-4 shadow-lg">
                      <FaBrain className="text-sm" />
                    </div>
                    <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">12 New Models</h4>
                    <h3 className="font-serif text-xl font-bold text-gray-800 leading-tight">Explore new<br/>exciting spaces</h3>
                 </div>
                 <div className="w-[45%] flex flex-col gap-3 relative">
                    {/* Tiny visual cards */}
                    <div className="w-full h-20 rounded-xl bg-gradient-to-r from-emerald-800 to-teal-900 border border-white/30 shadow-md transform rotate-3 absolute top-0 right-0 z-10" />
                    <div className="w-full h-20 rounded-xl bg-gradient-to-r from-pink-800 to-purple-900 border border-white/30 shadow-md transform -rotate-6 relative z-20 mt-4 ml-2 p-2 flex flex-col justify-end">
                       <span className="text-white text-[6px] font-bold">Amulet of Desire...</span>
                       <span className="text-gray-300 text-[5px]">AI generated model</span>
                    </div>
                 </div>
              </motion.div>

              {/* Box 7: Collaborate */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
                className="bg-white/85 backdrop-blur-3xl p-8 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/50 text-gray-900"
              >
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="font-serif text-xl font-bold text-gray-800 leading-tight w-1/2">Collaborate with<br/>other agents</h3>
                    <button className="bg-gray-900 text-white px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-black transition-colors shadow-lg">
                      <FiPlus /> Invite an agent
                    </button>
                 </div>
                 <div className="flex -space-x-3">
                    {/* Mock Avatars */}
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-gray-300 shadow-md overflow-hidden flex items-center justify-center ${i===1?'bg-pink-200':i===2?'bg-blue-200':i===3?'bg-purple-200':i===4?'bg-green-200':'bg-yellow-200'}`}>
                         <FaRobot className="text-gray-500 text-sm opacity-50" />
                      </div>
                    ))}
                 </div>
              </motion.div>

           </div>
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