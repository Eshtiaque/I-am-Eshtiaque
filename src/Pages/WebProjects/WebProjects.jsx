import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink, FiArrowRight, FiInfo } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaLeaf, FaDatabase } from 'react-icons/fa';
import Navbar from '../../Components/shared/Navbar';

export default function WebProjectsPage() {
  
  // ── 1. Featured Projects Data (For Hero Carousels) ──
  const featuredProjects = [
    { id: 1, title: "Health-ease", category: "Healthcare", desc: "Smart healthcare management with patient booking & secure records.", tags: ["MongoDB", "Express", "React"], img: "/pexels-ian-panelo-3571551.jpg" },
    { id: 2, title: "Nature-Nest", category: "E-Commerce", desc: "Boutique organic marketplace featuring dynamic cart logic.", tags: ["Next.js", "Stripe", "Tailwind"], img: "https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, title: "Saas Analytics", category: "Dashboard", desc: "Data visualization engine with real-time analytics & UI.", tags: ["TypeScript", "Framer", "Recharts"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" },
    { id: 4, title: "API Engine", category: "Backend", desc: "Robust architecture for high-traffic apps with rate limiting.", tags: ["Node.js", "Docker", "Redis"], img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop" }
  ];

  const row1 = [...featuredProjects, ...featuredProjects, ...featuredProjects];
  const row2 = [...[...featuredProjects].reverse(), ...[...featuredProjects].reverse(), ...[...featuredProjects].reverse()];
  const row3 = [...featuredProjects, ...featuredProjects, ...featuredProjects]; 
  const row4 = [...[...featuredProjects].reverse(), ...[...featuredProjects].reverse(), ...[...featuredProjects].reverse()]; 

  // ── 2. Project Data for the 16-Grid System (4x4 Matrix) ──
  const nanoProjects = [
    { id: 1, title: "AI Chatbot UI", category: "Artificial Intelligence", tags: ["Python", "OpenAI"], img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800" },
    { id: 2, title: "Weather App", category: "Web Application", tags: ["React", "API"], img: "https://images.unsplash.com/photo-1561484930-998b6a7b22e8?q=80&w=800" },
    { id: 3, title: "Task Manager", category: "Productivity", tags: ["Next.js", "Redux"], img: "https://images.unsplash.com/photo-1507925922873-b4c61db26501?q=80&w=800" },
    { id: 4, title: "Crypto Tracker", category: "Finance", tags: ["Web3", "API"], img: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800" },
    { id: 5, title: "E-Learning", category: "Education", tags: ["MERN", "AWS"], img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800" },
    { id: 6, title: "Blog Platform", category: "Content", tags: ["Markdown", "Next.js"], img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800" },
    { id: 7, title: "Social Connect", category: "Social Media", tags: ["Node.js", "Socket"], img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800" },
    { id: 8, title: "Recipe Finder", category: "Lifestyle", tags: ["React", "Tailwind"], img: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=800" }
  ];

  // 🔥 Perfect 16-Grid Logic (4 Columns) 🔥
  const projectPositions = [0, 2, 5, 7, 8, 10, 13, 15]; 
  
  const gridCells = Array.from({ length: 16 }, (_, index) => {
    if (projectPositions.includes(index)) {
      const projectIndex = projectPositions.indexOf(index);
      return { type: 'project', data: nanoProjects[projectIndex] };
    } else {
      return { type: 'leaf' };
    }
  });

  return (
    <div className="relative w-full bg-[#000000] text-white font-sans selection:bg-[#00ff88] selection:text-black overflow-x-hidden">
      
      {/* ── Navbar ── */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 px-4 md:px-10 pointer-events-none">
         <div className="pointer-events-auto">
            <Navbar theme='green' />
         </div>
      </div>

      {/* 🔥 Grid Background 🔥 */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#00ff88]/15 blur-[180px] rounded-full" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#00ff88]/10 blur-[150px] rounded-full" />
         <div className="absolute inset-0 opacity-[0.04]" style={{ 
           backgroundImage: 'linear-gradient(rgba(0, 255, 136, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 1) 1px, transparent 1px)', 
           backgroundSize: '40px 40px' 
         }} />
      </div>

      {/* =========================================
          SECTION 1: HERO CAROUSELS
          ========================================= */}
      <div className="relative w-full min-h-[100vh] flex flex-col justify-end z-10 pt-32 pb-10 max-w-[1600px] mx-auto overflow-hidden">
        
        <div className="absolute top-[12%] sm:top-[15%] md:top-[10%] left-0 right-0 mx-auto md:mx-0 md:left-12 lg:left-16 w-full px-6 md:px-0 sm:w-[90%] md:w-[60%] lg:w-[45%] flex flex-col items-center md:items-start text-center md:text-left z-20 pointer-events-auto">
            
            <motion.a 
              href="#"
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-[#00ff88] hover:text-white transition-colors mb-4 sm:mb-6 md:mb-8 w-fit mx-auto md:mx-0"
            >
              <FiArrowLeft className="text-lg md:text-lg" /> 
              <span className="text-[11px] md:text-[10px] font-black uppercase tracking-[0.2em] mt-0.5">Return</span>
            </motion.a>

            <h1 className="text-[4rem] sm:text-[4.5rem] md:text-7xl lg:text-[7rem] font-bold tracking-tighter text-white leading-[1.1] md:leading-[1] mb-4 sm:mb-6 drop-shadow-2xl" style={{ fontFamily: '"Signatura", cursive' }}>
              Web <br className="" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#a3e635] drop-shadow-[0_0_25px_rgba(0,255,136,0.4)]">Works.</span>
            </h1>
            
            <p className="text-gray-400 text-sm md:text-sm font-light leading-relaxed mb-6 sm:mb-8 max-w-[95%] sm:max-w-sm md:max-w-md mx-auto md:mx-0">
              A continuous stream of my latest engineering solutions. Fully responsive, heavily optimized, and built to scale. Watch the data flow.
            </p>

            <div className="lg:flex  md:flex hidden justify-center md:justify-start gap-4 text-2xl md:text-2xl text-[#a3e635]/90">
              <FaReact /> <FaNodeJs /> <FaLeaf /> <FaDatabase />
            </div>
            
        </div>

        <div className="w-full flex flex-col gap-2 sm:gap-3 relative z-10 mt-[250px] sm:mt-0">
            <div 
              className="w-[85%] sm:w-[80%] md:w-[35%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 90%, transparent 100%)' }}
            >
               <div className="flex gap-2 sm:gap-3 md:gap-4 w-max animate-scroll-left group-hover:pause-animation">
                 {row1.map((project, index) => <CarouselCard key={`r1-${index}`} project={project} />)}
               </div>
            </div>

            <div 
              className="w-[90%] md:w-[55%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}
            >
               <div className="flex gap-2 sm:gap-3 md:gap-4 w-max animate-scroll-right group-hover:pause-animation">
                 {row2.map((project, index) => <CarouselCard key={`r2-${index}`} project={project} />)}
               </div>
            </div>

            <div 
              className="w-[95%] md:w-[65%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 95%, transparent 100%)' }}
            >
               <div className="flex gap-2 sm:gap-3 md:gap-4 w-max animate-scroll-left-slow group-hover:pause-animation">
                 {row3.map((project, index) => <CarouselCard key={`r3-${index}`} project={project} />)}
               </div>
            </div>

            <div 
              className="w-full sm:w-[95%] md:w-[85%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)' }}
            >
               <div className="flex gap-2 sm:gap-3 md:gap-4 w-max animate-scroll-right-slow group-hover:pause-animation">
                 {row4.map((project, index) => <CarouselCard key={`r4-${index}`} project={project} />)}
               </div>
            </div>
        </div>
      </div>

      {/* =========================================
          SECTION 1.5: FULL WIDTH SKILL TYPOGRAPHY
          ========================================= */}
      <div className="relative z-10 w-full bg-black/50 backdrop-blur-md py-16 sm:py-20 md:py-32 px-4 sm:px-6 md:px-16 border-t border-b border-white/[0.05]">
         <div className="max-w-full mx-auto text-center md:text-right">
            
            {/* Small top label */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="flex items-center sm:items-end justify-center md:justify-end gap-2 text-[#00ff88] text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold mb-4 sm:mb-6"
            >
               <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00ff88] animate-pulse" /> Core Capabilities
            </motion.div>
            
            {/* The Big Statement */}
            <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="text-2xl sm:text-3xl md:text-5xl lg:text-[4rem] font-bold text-white leading-[1.3] md:leading-[1.2] tracking-tight"
            >
               Bridging the gap between <br className="hidden sm:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-emerald-600">complex logic</span> and <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-[#a3e635]">seamless <br className="hidden sm:block" /> user experience.</span> 
            </motion.h2>
            
            {/* Subtle sub-text */}
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="mt-6 sm:mt-8 md:text-left text-gray-400 text-xs sm:text-sm md:text-lg max-w-7xl font-light leading-relaxed mx-auto text-justify md:mx-0"
            >
               My core stack revolves around React, Node.js, Next.js, and MongoDB, allowing me to build robust and scalable full-stack architectures. But my vision goes beyond traditional web development. I have a deep passion for Artificial Intelligence, Machine Learning, and Python-driven solutions. From architecting intelligent RAG-based chatbots and multi-tool AI agents to integrating deep learning models like Vision Transformers (ViT) and BERT, I thrive at the intersection of complex data and sleek design. My ultimate goal is to craft digital experiences where seamless, interactive UI/UX meets advanced algorithmic logic, ensuring every application is secure, blazing fast, and remarkably smart.
            </motion.p>

         </div>
      </div>

      {/* =========================================
          SECTION 2: 16-GRID 4x4 MATRIX (Sequential Fade-In)
          ========================================= */}
      <div className="relative z-10 w-full bg-[#020202]/90 backdrop-blur-3xl pt-16 sm:pt-24 pb-16 sm:pb-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
          
          <div className="mb-10 sm:mb-14 text-center md:text-left">
             <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
               Eco <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#a3e635]">Matrix.</span>
             </h2>
             <p className="text-gray-400 font-light text-[10px] sm:text-[11px] md:text-sm">A seamless informational matrix optimizing cognitive flow and visual clarity.</p>
          </div>

          {/* 🔥 Modified Grid for Mobile: 2 columns on mobile, 3 on md, 4 on lg 🔥 */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6 auto-rows-[90px] sm:auto-rows-[110px] md:auto-rows-[130px] pt-4 sm:pt-8">
             {gridCells.map((item, index) => {
               
               if (item.type === 'project') {
                 return (
                   <NanoGlassRow 
                     key={`project-${index}`} 
                     item={item.data} 
                     index={index} 
                   />
                 );
               } 
               
               return (
                 <PopOutLeafCard 
                   key={`leaf-${index}`} 
                   index={index} 
                 />
               );
             })}
          </div>

        </div>
      </div>

      {/* =========================================
          SECTION 2.5: INFINITE MARQUEE SCROLL
          ========================================= */}
      <div className="relative z-10 w-full overflow-hidden py-3 sm:py-4 lg:mb-10 mb-0">
         <div className="flex w-max animate-marquee whitespace-nowrap items-center">
            {/* ── Marquee Text ── */}
            {[...Array(6)].map((_, i) => (
              <span key={i} className="flex items-center">
                 <span className="text-xl sm:text-2xl md:text-3xl font-thin tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-200 opacity-60 uppercase px-4 sm:px-8">
                    I thrive at the intersection of complex data and sleek design. My ultimate goal is to craft digital experiences where seamless, interactive UI/UX meets advanced algorithmic logic, ensuring every application is secure, blazing fast, and remarkably smart.
                 </span>
              </span>
            ))}
         </div>
      </div>

      {/* =========================================
          SECTION 3: FOOTER (GREEN RADIAL WITH POTTED PLANT)
          ========================================= */}
      <div className="relative z-10 w-full py-16 sm:py-20 md:py-28 px-4 sm:px-6 bg-[radial-gradient(ellipse_at_bottom,_rgba(163,230,53,0.15)_0%,_rgba(0,0,0,1)_70%)] flex flex-col items-center justify-center text-center overflow-hidden">
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-2xl relative z-10 w-full"
         >
            
            {/* 🔥 Potted Plant Image Section 🔥 */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 mx-auto mb-4 sm:mb-6 cursor-pointer group"
            >
               <div className="absolute inset-0 blur-[20px] sm:blur-[30px] rounded-full animate-pulse transition-colors duration-500" />
               
               <img 
                 src="/pro/managePhoto.png" 
                 alt="Potted Plant" 
                 className="relative z-10 w-full h-full object-contain group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500" 
               />
            </motion.div>
            
            <hr className='w-full border-t border-[#a3e635]/20 mb-6 sm:mb-10'/>

            <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-white mb-3 sm:mb-4">
              Ready to <br/> <span className="text-[#a3e635]">Innovate?</span>
            </h2>
            <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm font-light leading-relaxed mb-5 sm:mb-6 px-4">
              Whether you need a full-stack application or a robust backend engine, I'm available for freelance work and full-time roles.
            </p>
            <motion.a 
              href="/hire"
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#a3e635] hover:bg-white text-black font-bold text-[9px] sm:text-[10px] uppercase tracking-[0.2em] rounded-lg px-4 sm:px-5 py-2.5 sm:py-3 transition-all shadow-[0_0_15px_rgba(163,230,53,0.3)] hover:shadow-[0_0_25px_rgba(163,230,53,0.6)]"
            >
              <FiExternalLink className="text-[10px] sm:text-[12px]" /> Contact Me
            </motion.a>
         </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes scroll-right { 0% { transform: translateX(-33.33%); } 100% { transform: translateX(0); } }
        .animate-scroll-left { animation: scroll-left 30s linear infinite; }
        .animate-scroll-left-slow { animation: scroll-left 40s linear infinite; }
        .animate-scroll-right { animation: scroll-right 35s linear infinite; }
        .animate-scroll-right-slow { animation: scroll-right 45s linear infinite; }
        .animate-marquee { animation: scroll-left 120s linear infinite; }
        .pause-animation { animation-play-state: paused; }
        @import url('https://fonts.googleapis.com/css2?family=Signatura&display=swap');
      `}} />

    </div>
  );
}

// ── 3D POP-OUT LEAF COMPONENT ──
function PopOutLeafCard({ index }) {
  const isAlt = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'brightness(0) blur(10px)' }}
      whileInView={{ opacity: 1, filter: 'brightness(1) blur(0px)' }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}
      className="relative w-full h-full group z-0 hover:z-20 cursor-crosshair overflow-visible"
    >
       <div className="absolute inset-0 rounded-xl sm:rounded-2xl backdrop-blur-2xl border-t-white/[0.12] shadow-[0_4px_30px_rgba(0,0,0,0.2)] transition-all duration-500 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-16 sm:h-16 blur-xl sm:blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
       </div>
       
       <motion.img 
         animate={{ 
           y: [0, isAlt ? -6 : 6, 0], 
           rotate: [0, isAlt ? 3 : -3, 0] 
         }}
         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
         src="/pro/updated3.png" 
         alt="3D Floating Leaf" 
         // Responsive sizes and positioning for mobile
         className={`absolute ${isAlt ? '-top-4 -right-3 md:-top-8 md:-right-6' : '-bottom-4 -left-3 md:-bottom-6 md:-left-6 rotate-180'} w-16 h-16 sm:w-20 sm:h-20 md:w-36 md:h-36 object-contain drop-shadow-[0_10px_15px_rgba(0,255,136,0.3)] group-hover:scale-110 group-hover:-translate-y-2 sm:group-hover:-translate-y-4 group-hover:drop-shadow-[0_20px_30px_rgba(0,255,136,0.6)] transition-all duration-500 pointer-events-none`}
       />
    </motion.div>
  );
}

// ── Reusable Component: Carousel Card ──
function CarouselCard({ project }) {
  return (
    <div className="w-[220px] sm:w-[280px] md:w-[320px] h-[80px] sm:h-[100px] md:h-[120px] bg-[#0a0a0a] rounded-lg sm:rounded-xl border border-white/5 flex overflow-hidden hover:border-[#00ff88]/50 hover:shadow-[0_0_20px_rgba(0,255,136,0.2)] transition-all duration-300 cursor-pointer">
      <div className="w-[80px] sm:w-[100px] md:w-[120px] h-full relative overflow-hidden shrink-0 bg-black">
          <img src={project.img} alt={project.title} className="w-full h-full object-cover opacity-90 transition-all duration-500" />
      </div>
      <div className="p-2 sm:p-3 flex flex-col justify-center flex-1">
          <div className="mb-1">
            <span className="inline-block border border-[#00ff88]/30 text-[#00ff88] text-[6px] sm:text-[7px] font-bold uppercase tracking-widest px-1 sm:px-1.5 py-0.5 rounded-sm bg-[#00ff88]/5">
              {project.category}
            </span>
          </div>
          <h3 className="text-white font-extrabold text-xs sm:text-sm group-hover:text-[#00ff88] transition-colors leading-tight mb-0.5 sm:mb-1 truncate">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-1 mt-0.5 sm:mt-1">
            {project.tags.slice(0,2).map(tag => (
              <span key={tag} className="text-[#a3e635] text-[5px] sm:text-[6px] md:text-[7px] font-medium bg-[#a3e635]/10 px-1 sm:px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
      </div>
    </div>
  );
}

// ── Reusable Component: Nano Glass Row (Projects) ──
function NanoGlassRow({ item, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'brightness(0) blur(10px)' }}
      whileInView={{ opacity: 1, filter: 'brightness(1) blur(0px)' }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}

      className="w-full h-full group flex flex-row items-center justify-between p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl bg-black backdrop-blur-2xl border border-white/[0.05] border-t-white/[0.12] shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:border-[#00ff88]/40 hover:shadow-[0_15px_40px_rgba(0,255,136,0.15)] transition-all duration-500 cursor-pointer relative z-10 hover:z-20 overflow-hidden"
    >
       <img 
         src={item.img} 
         alt={item.title} 
         className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-700" 
       />
       
       <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30 group-hover:from-black/80 transition-colors duration-500 pointer-events-none" />

       <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10 w-full overflow-hidden pr-1 sm:pr-2">
          <div className="flex-1 min-w-0">
             <h3 className="text-xs sm:text-sm md:text-2xl font-bold sm:font-thin text-white/90 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#00ff88] group-hover:to-[#a3e635] transition-all duration-300 mb-0.5 sm:mb-1 truncate drop-shadow-sm">
               {item.title}
             </h3>
             <div className="flex flex-wrap items-center gap-1 sm:gap-2">
               <span className="text-[#00ff88]/80 group-hover:text-[#00ff88] text-[5px] sm:text-[7px] md:text-[8px] uppercase tracking-wider sm:tracking-[0.2em] font-black transition-colors">
                 {item.category}
               </span>
             </div>
          </div>
       </div>
       
       <div className="flex items-center relative z-10 justify-end shrink-0 ml-1 sm:ml-2">
          
          <div className="flex items-center gap-0 group-hover:gap-1 sm:group-hover:gap-1.5 md:group-hover:gap-2 transition-all duration-500 ease-out overflow-hidden w-0 group-hover:w-[50px] sm:group-hover:w-[65px] md:group-hover:w-[75px] opacity-0 group-hover:opacity-100 mr-0 group-hover:mr-1 sm:group-hover:mr-1.5 md:group-hover:mr-2">
             <a href="#" className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/80 hover:bg-white/20 transition-all duration-300 backdrop-blur-md">
                <FiGithub className="text-[10px] sm:text-[12px] md:text-[14px]" />
             </a>
             <a href="#" className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-[#00ff88] hover:border-[#00ff88]/80 hover:bg-[#00ff88]/20 transition-all duration-300 backdrop-blur-md">
                <FiInfo className="text-[10px] sm:text-[12px] md:text-[14px]" />
             </a>
          </div>

          <a href="#" className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#00ff88] group-hover:border-[#00ff88] group-hover:text-black group-hover:shadow-[0_0_15px_rgba(0,255,136,0.6)] transition-all duration-300 bg-black/60 backdrop-blur-xl">
             <FiArrowRight className="text-[10px] sm:text-xs md:text-sm -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
          </a>

       </div>
    </motion.div>
  );
}