import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink, FiMonitor, FiServer, FiLayout } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

export default function WebProjectsPage() {
  // ── Web Projects Data ──
  const projects = [
    {
      id: 1,
      title: "Health-ease",
      category: "Full-Stack MERN",
      desc: "A comprehensive healthcare management platform. Features include patient appointment booking, doctor dashboards, and secure medical record management, fully deployed on Vercel.",
      tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
      icon: <FaReact />,
      color: "text-blue-400",
      bgGlow: "group-hover:shadow-[0_0_40px_rgba(96,165,250,0.15)]",
      borderColor: "group-hover:border-blue-500/50",
      img: "https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?q=80&w=1000&auto=format&fit=crop", // আপনার প্রজেক্টের স্ক্রিনশট লিংক দিবেন
      github: "#",
      live: "#"
    },
    {
      id: 2,
      title: "Nature-Nest",
      category: "E-Commerce Platform",
      desc: "A modern, fully responsive e-commerce web application dedicated to natural and organic products. Includes user authentication, a dynamic shopping cart, and a secure checkout process.",
      tags: ["React", "Node.js", "Stripe API", "Redux", "Vercel"],
      icon: <FiLayout />,
      color: "text-emerald-400",
      bgGlow: "group-hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]",
      borderColor: "group-hover:border-emerald-500/50",
      img: "https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?q=80&w=1000&auto=format&fit=crop", // আপনার প্রজেক্টের স্ক্রিনশট লিংক দিবেন
      github: "#",
      live: "#"
    },
    {
      id: 3,
      title: "NextGen Dashboard SaaS",
      category: "Frontend Architecture",
      desc: "A highly interactive analytics dashboard featuring complex data visualization, real-time updates, and a glassmorphic UI design system built from scratch.",
      tags: ["Next.js", "TypeScript", "Framer Motion", "Recharts"],
      icon: <FiMonitor />,
      color: "text-purple-400",
      bgGlow: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]",
      borderColor: "group-hover:border-purple-500/50",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop", // আপনার প্রজেক্টের স্ক্রিনশট লিংক দিবেন
      github: "#",
      live: "#"
    },
    {
      id: 4,
      title: "Scalable REST API Service",
      category: "Backend Engineering",
      desc: "A robust backend architecture designed for high-traffic applications. Implements advanced JWT authentication, rate limiting, and optimized MongoDB aggregation pipelines.",
      tags: ["Node.js", "Express", "MongoDB", "JWT", "Docker"],
      icon: <FiServer />,
      color: "text-orange-400",
      bgGlow: "group-hover:shadow-[0_0_40px_rgba(251,146,60,0.15)]",
      borderColor: "group-hover:border-orange-500/50",
      img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop", // আপনার প্রজেক্টের স্ক্রিনশট লিংক দিবেন
      github: "#",
      live: "#"
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030008] text-white font-sans overflow-x-hidden pb-24">
      
      {/* ── Background Ambient Glows ── */}
      <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 blur-[150px] pointer-events-none z-0" />
      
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
            Web <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-[0_0_15px_rgba(96,165,250,0.4)]">Development</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
            Building scalable, responsive, and high-performance web applications using modern full-stack technologies.
          </p>
        </div>
        
        {/* Decorative Element */}
        <div className="hidden md:flex items-center gap-4 text-gray-500">
           <div className="flex gap-2 text-3xl opacity-30">
             <FaReact /> <FaNodeJs /> <FaDatabase />
           </div>
           <div className="text-xs font-bold uppercase tracking-[0.3em] text-right">MERN Stack <br/> Solutions</div>
        </div>
      </div>


      {/* ==============================================
          WEB PROJECTS GRID (Large Image Cards)
      ============================================== */}
      <div className="relative z-30 max-w-[1400px] mx-auto px-4 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative flex flex-col rounded-[2rem] bg-[#0a0514] border border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-2 ${project.bgGlow} ${project.borderColor}`}
            >
              
              {/* ── Project Cover Image Area ── */}
              <div className="relative w-full h-56 md:h-72 overflow-hidden bg-black/50">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] to-transparent pointer-events-none" />
                
                {/* Floating Category Badge */}
                <div className="absolute top-6 right-6">
                  <span className="px-4 py-1.5 text-[10px] md:text-xs font-black uppercase tracking-widest text-white bg-black/40 backdrop-blur-md border border-white/10 rounded-full shadow-lg">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* ── Content Details Area ── */}
              <div className="p-6 md:p-8 md:pt-4 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl shadow-inner ${project.color}`}>
                    {project.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-6 flex-1">
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1.5 text-[10px] md:text-xs font-semibold text-gray-300 bg-white/5 border border-white/10 rounded-md backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-white/10 mb-6 group-hover:bg-white/20 transition-colors" />

                {/* Buttons: Live & Code */}
                <div className="flex items-center gap-4">
                  <a href={project.live} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white transition-colors group-hover:border-blue-500/30`}>
                    <FiExternalLink className="text-lg" /> Live Preview
                  </a>
                  <a href={project.github} className="w-12 h-12 md:w-32 flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-gray-300 hover:text-white">
                    <FiGithub className="text-lg" /> <span className="hidden md:block text-sm font-bold">Source</span>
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