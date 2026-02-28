import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink, FiActivity, FiDatabase } from 'react-icons/fi';
import { FaRobot, FaBrain, FaWaveSquare, FaPlane, FaProjectDiagram } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

export default function AIProjectsPage() {
  // ── AI & ML Projects Data ──
  const projects = [
    {
      id: 1,
      title: "Bangla AI Chatbot (RAG)",
      category: "Generative AI & NLP",
      desc: "An intelligent conversational agent built for the Bengali language. It utilizes a Retrieval-Augmented Generation (RAG) approach powered by Llama 3.1, with a clean interface deployed on Streamlit.",
      tags: ["Llama 3.1", "RAG", "Streamlit", "Python", "NLP"],
      icon: <FaRobot />,
      color: "text-emerald-400",
      bgGlow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]",
      borderColor: "group-hover:border-emerald-500/50",
      github: "#",
      live: "#"
    },
    {
      id: 2,
      title: "Multi-Tool Medical AI Agent",
      category: "Agentic AI & Healthcare",
      desc: "An advanced healthcare assistant capable of complex reasoning and tool execution. Built using LangChain and Groq to process medical data, answer queries, and assist in diagnostic workflows.",
      tags: ["LangChain", "Groq", "LLM Agents", "Healthcare AI"],
      icon: <FiActivity />,
      color: "text-cyan-400",
      bgGlow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
      borderColor: "group-hover:border-cyan-500/50",
      github: "#",
      live: "#"
    },
    {
      id: 3,
      title: "Speech Emotion Recognition (SER)",
      category: "Deep Learning & Audio",
      desc: "A deep learning pipeline designed to classify human emotions from audio signals. The project includes a comparative analysis of CNN, LSTM, and Hybrid model architectures for optimal accuracy.",
      tags: ["CNN", "LSTM", "Audio Processing", "TensorFlow/Keras"],
      icon: <FaWaveSquare />,
      color: "text-purple-400",
      bgGlow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
      borderColor: "group-hover:border-purple-500/50",
      github: "#",
      live: "#"
    },
    {
      id: 4,
      title: "Disease Detection via Split FL",
      category: "Computer Vision & FL",
      desc: "A privacy-preserving medical imaging solution. It implements a Vision Transformer (ViT) architecture trained across decentralized nodes using Split Federated Learning to protect raw patient data.",
      tags: ["Vision Transformers", "Federated Learning", "PyTorch", "Medical CV"],
      icon: <FaBrain />,
      color: "text-pink-400",
      bgGlow: "group-hover:shadow-[0_0_30px_rgba(244,114,182,0.15)]",
      borderColor: "group-hover:border-pink-500/50",
      github: "#",
      live: "#"
    },
    {
      id: 5,
      title: "Aviation Critical Failure Prediction",
      category: "Predictive Analytics & NLP",
      desc: "A predictive maintenance AI for the aviation industry. Involves fine-tuning a BERT model on unstructured maintenance logs and technician reports to predict critical system failures before they occur.",
      tags: ["BERT", "NLP", "Predictive Maintenance", "Transformers"],
      icon: <FaPlane />,
      color: "text-blue-400",
      bgGlow: "group-hover:shadow-[0_0_30px_rgba(96,165,250,0.15)]",
      borderColor: "group-hover:border-blue-500/50",
      github: "#",
      live: "#"
    },
    {
      id: 6,
      title: "SQuAD Question-Answering System",
      category: "NLP & Transfer Learning",
      desc: "An intelligent QA system developed by fine-tuning a pre-trained BERT model on the Stanford Question Answering Dataset (SQuAD) to extract precise answers from given context paragraphs.",
      tags: ["BERT", "SQuAD", "Question Answering", "Hugging Face"],
      icon: <FiDatabase />,
      color: "text-yellow-400",
      bgGlow: "group-hover:shadow-[0_0_30px_rgba(250,204,21,0.15)]",
      borderColor: "group-hover:border-yellow-500/50",
      github: "#",
      live: "#"
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030008] text-white font-sans overflow-x-hidden pb-24">
      
      {/* ── Background Ambient Glows ── */}
      <div className="absolute top-[5%] left-[-10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] pointer-events-none z-0" />
      
      {/* ── Top Bar (Navbar & Back Button) ── */}
      <div className="relative z-50 w-full flex justify-center pt-6 px-4 md:px-10 shrink-0">
        <Navbar />
      </div>

      <div className="relative z-40 px-4 md:px-10 lg:px-20 mt-8 shrink-0 flex justify-between items-center max-w-[1400px] mx-auto">
        <motion.button 
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all shadow-md backdrop-blur-md"
        >
          <FiArrowLeft className="text-lg" />
          <span className="text-[11px] font-black uppercase tracking-widest mt-[1px]">Back</span>
        </motion.button>
      </div>

      {/* ── Page Header ── */}
      <div className="relative z-30 max-w-[1400px] mx-auto px-4 md:px-10 lg:px-20 mt-8 mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
            AI & Machine <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">Learning</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
            A showcase of my intelligent systems, ranging from generative NLP models and agentic workflows to deep learning and predictive analytics.
          </p>
        </div>
        
        {/* Decorative Element */}
        <div className="hidden md:flex items-center gap-4 text-gray-500">
           <FaProjectDiagram className="text-4xl opacity-20" />
           <div className="text-xs font-bold uppercase tracking-[0.3em]">Neural Networks <br/> & Architecture</div>
        </div>
      </div>


      {/* ==============================================
          PROJECTS GRID
      ============================================== */}
      <div className="relative z-30 max-w-[1400px] mx-auto px-4 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative flex flex-col h-full rounded-[2rem] bg-[#0a0514] border border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-2 ${project.bgGlow} ${project.borderColor}`}
            >
              
              {/* Subtle Inner Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
              
              {/* Top Section: Icon & Category */}
              <div className="p-6 md:p-8 pb-0">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shadow-inner ${project.color} group-hover:scale-110 transition-transform duration-500`}>
                    {project.icon}
                  </div>
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-500 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-snug mb-3 group-hover:text-gray-200 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-sm text-gray-400 leading-relaxed mb-6 line-clamp-4">
                  {project.desc}
                </p>
              </div>

              {/* Spacer to push tags and buttons to the bottom */}
              <div className="flex-1" />

              {/* Bottom Section: Tags & Links */}
              <div className="p-6 md:p-8 pt-0">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 text-[10px] md:text-xs font-semibold text-gray-300 bg-white/5 border border-white/10 rounded-md backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-white/10 mb-6 group-hover:bg-white/20 transition-colors" />

                {/* Links / Buttons */}
                <div className="flex items-center gap-4">
                  <a href={project.github} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white transition-colors">
                    <FiGithub className="text-lg" /> Code
                  </a>
                  <a href={project.live} className={`w-12 h-12 flex shrink-0 items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors ${project.color}`}>
                    <FiExternalLink className="text-lg group-hover:rotate-45 transition-transform" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
          
        </div>
      </div>

    </div>
  );
}