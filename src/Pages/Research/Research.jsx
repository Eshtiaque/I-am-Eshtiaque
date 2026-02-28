import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiExternalLink, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';
import { FaBrain, FaNetworkWired, FaShieldAlt, FaPlaneDeparture } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

export default function ResearchPage() {
  // ── ১. Core Research Focus Areas ──
  const focusAreas = [
    { id: 1, title: "Deep Learning & ViT", desc: "Exploring Vision Transformers for advanced computer vision and medical imaging.", icon: <FaBrain />, color: "text-purple-400", bg: "bg-purple-500/10" },
    { id: 2, title: "Federated Learning", desc: "Privacy-preserving distributed AI training techniques across decentralized edge devices.", icon: <FaNetworkWired />, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { id: 3, title: "Digital Twin Technology", desc: "Creating virtual replicas of physical systems for predictive analytics and simulation.", icon: <FiLayers />, color: "text-orange-400", bg: "bg-orange-500/10" },
    { id: 4, title: "Natural Language Processing", desc: "Fine-tuning large language models (LLMs) and BERT architectures for complex text analysis.", icon: <FiDatabase />, color: "text-green-400", bg: "bg-green-500/10" },
  ];

  // ── ২. Featured Research Projects / Papers ──
  const researchProjects = [
    { 
      id: 1, 
      title: "Privacy-Preserving Disease Detection via Split FL", 
      timeline: "Ongoing Research",
      desc: "Developed a distributed healthcare framework utilizing a Vision Transformer (ViT) model combined with Split Federated Learning. This approach allows hospitals to collaboratively train disease detection models without sharing sensitive raw patient data.", 
      tags: ["Vision Transformers", "Split Federated Learning", "Medical AI", "PyTorch"],
      icon: <FiCpu />,
      link: "#"
    },
    { 
      id: 2, 
      title: "Blockchain-Secured FL against Data Poisoning", 
      timeline: "Completed",
      desc: "Implemented a Proof-of-Work (PoW) blockchain consensus mechanism to defend Federated Learning networks against malicious nodes and data poisoning attacks, ensuring model integrity and robustness.", 
      tags: ["Blockchain", "Data Security", "Federated Learning", "Cryptography"],
      icon: <FaShieldAlt />,
      link: "#"
    },
    { 
      id: 3, 
      title: "Critical Failure Prediction AI for Aviation", 
      timeline: "Academic Project",
      desc: "Fine-tuned a robust BERT model on aviation maintenance logs to predict critical system failures before they occur. The NLP pipeline extracts contextual warning signs from unstructured technician reports.", 
      tags: ["NLP", "BERT", "Predictive Maintenance", "Python"],
      icon: <FaPlaneDeparture />,
      link: "#"
    },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030008] text-white font-sans overflow-x-hidden pb-20">
      
      {/* ── Background Ambient Glows ── */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[150px] pointer-events-none z-0" />
      
      {/* ── Top Bar (Navbar & Back Button) ── */}
      <div className="relative z-50 w-full flex justify-center pt-6 px-4 md:px-10 shrink-0">
        <Navbar />
      </div>

      <div className="relative z-40 px-4 md:px-10 lg:px-20 mt-8 shrink-0 flex justify-between items-center max-w-7xl mx-auto">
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
      <div className="relative z-30 max-w-7xl mx-auto px-4 md:px-10 lg:px-20 mt-8 mb-16 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
          Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">Innovation</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
          Exploring the intersections of distributed machine learning, computer vision, and secure AI systems to solve real-world complexities.
        </p>
      </div>


      <div className="relative z-30 max-w-7xl mx-auto px-4 md:px-10 lg:px-20 flex flex-col gap-24">
        
        {/* ==============================================
            SECTION 1: CORE FOCUS AREAS (Grid)
        ============================================== */}
        <section>
          <div className="mb-8 flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white/90">Core Focus Areas</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent ml-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative p-6 md:p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-start gap-5 relative z-10">
                  <div className={`w-14 h-14 rounded-2xl ${area.bg} border border-white/5 flex items-center justify-center text-3xl ${area.color} shadow-lg shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    {area.icon}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">{area.title}</h3>
                    <p className="text-xs md:text-sm text-gray-500 font-medium leading-relaxed">{area.desc}</p>
                  </div>
                </div>
                {/* Background Glow on hover */}
                <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full ${area.bg} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              </motion.div>
            ))}
          </div>
        </section>


        {/* ==============================================
            SECTION 2: RESEARCH PROJECTS & PAPERS
        ============================================== */}
        <section>
          <div className="mb-10 flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white/90">Selected Works</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent ml-4" />
          </div>

          <div className="flex flex-col gap-8">
            {researchProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-1 md:p-1.5 rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent overflow-hidden"
              >
                {/* Inner Card content */}
                <div className="relative w-full h-full bg-[#0a0514] rounded-[1.8rem] p-6 md:p-10 flex flex-col md:flex-row gap-6 md:gap-10 border border-white/5 z-10">
                  
                  {/* Left Icon Area */}
                  <div className="hidden md:flex flex-col items-center shrink-0">
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-white/70 shadow-inner">
                      {project.icon}
                    </div>
                    <div className="w-[1px] flex-1 bg-gradient-to-b from-white/10 to-transparent mt-4" />
                  </div>

                  {/* Right Content Area */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase tracking-widest mb-3 border border-purple-500/20">
                          {project.timeline}
                        </span>
                        <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight leading-snug group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <a href={project.link} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 hover:text-cyan-400 transition-colors shrink-0 border border-white/10 text-gray-400">
                        <FiExternalLink />
                      </a>
                    </div>
                    
                    <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-6 max-w-4xl">
                      {project.desc}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag, i) => (
                         <span key={i} className="px-4 py-1.5 text-[10px] md:text-xs font-semibold text-gray-300 bg-white/5 border border-white/5 rounded-lg backdrop-blur-sm">
                           {tag}
                         </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}