import React from 'react';
import { motion } from 'framer-motion';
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

  // ── 2. Project Data for the Checkerboard 27-Grid System ──
  // 1 থেকে 27 এর মধ্যে বিজোড় ঘরগুলো (1,3,5...27) মোট 14 টি। তাই 14টি প্রজেক্ট ডাটা লাগবে।
  const nanoProjects = [
    { id: 1, title: "AI Chatbot UI", category: "Artificial Intelligence", tags: ["Python", "OpenAI"], img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800" },
    { id: 2, title: "Weather App", category: "Web Application", tags: ["React", "API"], img: "https://images.unsplash.com/photo-1561484930-998b6a7b22e8?q=80&w=800" },
    { id: 3, title: "Task Manager", category: "Productivity", tags: ["Next.js", "Redux"], img: "https://images.unsplash.com/photo-1507925922873-b4c61db26501?q=80&w=800" },
    { id: 4, title: "Crypto Tracker", category: "Finance", tags: ["Web3", "API"], img: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800" },
    { id: 5, title: "E-Learning", category: "Education", tags: ["MERN", "AWS"], img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800" },
    { id: 6, title: "Blog Platform", category: "Content", tags: ["Markdown", "Next.js"], img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800" },
    { id: 7, title: "Social Connect", category: "Social Media", tags: ["Node.js", "Socket"], img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800" },
    { id: 8, title: "Recipe Finder", category: "Lifestyle", tags: ["React", "Tailwind"], img: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=800" },
    { id: 9, title: "Admin Core Pro", category: "Dashboard", tags: ["Vue.js", "Firebase"], img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800" },
    { id: 10, title: "Health-ease", category: "Healthcare", tags: ["MongoDB", "Express"], img: "/pexels-ian-panelo-3571551.jpg" },
    { id: 11, title: "Nature-Nest", category: "E-Commerce", tags: ["Next.js", "Stripe"], img: "https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?q=80&w=800" },
    { id: 12, title: "Saas Analytics", category: "Dashboard", tags: ["TypeScript", "Recharts"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800" },
    { id: 13, title: "Finance App", category: "Finance", tags: ["React Native"], img: "https://images.unsplash.com/photo-1616077168079-7e09a6a715f0?q=80&w=800" },
    { id: 14, title: "Web Engine", category: "Backend", tags: ["Go", "PostgreSQL"], img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800" }
  ];

  // 🔥 27-Grid Logic (Checkerboard Pattern) 🔥
  // 1, 3, 5... (Odd) = Project | 2, 4, 6... (Even) = Leaf Image
  const gridCells = Array.from({ length: 27 }, (_, index) => {
    const position = index + 1; 
    if (position % 2 !== 0) {
      // বিজোড় ঘর (প্রজেক্ট বসবে)
      const projectIndex = Math.floor(index / 2);
      return { type: 'project', data: nanoProjects[projectIndex] };
    } else {
      // জোড় ঘর (পাতার ছবি বসবে)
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

      {/* 🔥 Square-Grid Line Background 🔥 */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#00ff88]/15 blur-[180px] rounded-full" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#00ff88]/10 blur-[150px] rounded-full" />
         <div className="absolute inset-0 opacity-[0.04]" style={{ 
           backgroundImage: 'linear-gradient(rgba(0, 255, 136, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 1) 1px, transparent 1px)', 
           backgroundSize: '40px 40px' 
         }} />
      </div>

      {/* =========================================
          SECTION 1: CASCADING 4-ROW HERO
          ========================================= */}
      <div className="relative w-full min-h-[100vh] flex flex-col justify-end z-10 pt-32 pb-10 max-w-[1600px] mx-auto overflow-hidden">
        
        {/* ── Left Side: Text Content ── */}
        <div className="absolute top-[20%] md:top-[10%] left-6 md:left-12 lg:left-16 w-[90%] md:w-[60%] lg:w-[45%] z-20 pointer-events-auto">
            <motion.a 
              href="#"
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-[#00ff88] hover:text-white transition-colors mb-6 md:mb-8 w-fit"
            >
              <FiArrowLeft className="text-lg" /> 
              <span className="text-[10px] font-black uppercase tracking-[0.2em] mt-0.5">Return</span>
            </motion.a>

            <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tighter text-white leading-[1] mb-6 drop-shadow-2xl" style={{ fontFamily: '"Signatura", cursive' }}>
              Web <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#a3e635] drop-shadow-[0_0_25px_rgba(0,255,136,0.4)]">Works.</span>
            </h1>
            <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed mb-8 max-w-sm md:max-w-md">
              A continuous stream of my latest engineering solutions. Fully responsive, heavily optimized, and built to scale. Watch the data flow.
            </p>

            <div className="flex gap-4 text-xl md:text-2xl text-[#a3e635]/90">
              <FaReact /> <FaNodeJs /> <FaLeaf /> <FaDatabase />
            </div>
        </div>

        {/* ── Right Side: 4 CASCADING CAROUSELS ── */}
        <div className="w-full flex flex-col gap-3 relative z-10">
            <div 
              className="w-[80%] md:w-[35%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 90%, transparent 100%)' }}
            >
               <div className="flex gap-3 md:gap-4 w-max animate-scroll-left group-hover:pause-animation">
                 {row1.map((project, index) => <CarouselCard key={`r1-${index}`} project={project} />)}
               </div>
            </div>

            <div 
              className="w-[90%] md:w-[55%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}
            >
               <div className="flex gap-3 md:gap-4 w-max animate-scroll-right group-hover:pause-animation">
                 {row2.map((project, index) => <CarouselCard key={`r2-${index}`} project={project} />)}
               </div>
            </div>

            <div 
              className="w-[95%] md:w-[65%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 95%, transparent 100%)' }}
            >
               <div className="flex gap-3 md:gap-4 w-max animate-scroll-left-slow group-hover:pause-animation">
                 {row3.map((project, index) => <CarouselCard key={`r3-${index}`} project={project} />)}
               </div>
            </div>

            <div 
              className="w-[95%] md:w-[85%] ml-auto overflow-hidden group relative"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)' }}
            >
               <div className="flex gap-3 md:gap-4 w-max animate-scroll-right-slow group-hover:pause-animation">
                 {row4.map((project, index) => <CarouselCard key={`r4-${index}`} project={project} />)}
               </div>
            </div>
        </div>
      </div>

      {/* =========================================
          SECTION 2: 27-GRID SYSTEM (Projects & Leaves)
          ========================================= */}
      <div className="relative z-10 w-full bg-[#020202]/90 backdrop-blur-3xl border-t border-[#00ff88]/10 pt-20 pb-24">
        <div className="max-w-[1400px] mx-auto px-4 md:px-10 lg:px-16">
          
          <div className="mb-14 text-center md:text-left">
             <h2 className="text-3xl md:text-5xl font-black text-white mb-2">
               Eco <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#a3e635]">Matrix.</span>
             </h2>
             <p className="text-gray-400 font-light text-[11px] md:text-sm">A balanced grid blending technology with nature's architecture.</p>
          </div>

          {/* 🔥 27 Cell Checkerboard Grid (3 columns on PC) 🔥 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[90px] md:auto-rows-[100px]">
             {gridCells.map((item, index) => {
               
               // যদি বিজোড় ঘর হয়, তবে প্রজেক্ট (NanoGlassRow) দেখাব
               if (item.type === 'project') {
                 return (
                   <NanoGlassRow key={`project-${index}`} item={item.data} index={index + 1} />
                 );
               } 
               
               // আর যদি জোড় ঘর হয়, তবে সুন্দর সবুজ পাতার ছবি দেখাব
               return (
                 <motion.div 
                   key={`leaf-${index}`} 
                   initial={{ opacity: 0, scale: 0.95 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   className="group w-full h-full rounded-lg overflow-hidden relative cursor-crosshair shadow-lg"
                 >
                   {/* Beautiful Dark Green Leaf Image */}
                   <img 
                     src="/public/pro/pexels-pixabay-158780.jpg" 
                     alt="Green Leaf" 
                     className="absolute inset-0 w-full h-full object-cover opacity-80  group-hover:grayscale-0 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700" 
                   />
                   {/* Dark overlay to match the theme */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-30 transition-opacity duration-500" />
                   
                   {/* Subtle hover icon */}
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                     <FaLeaf className="text-[#00ff88] text-2xl drop-shadow-[0_0_15px_rgba(0,255,136,1)]" />
                   </div>
                 </motion.div>
               );
             })}
          </div>

        </div>
      </div>

      {/* =========================================
          SECTION 3: FOOTER (GREEN RADIAL)
          ========================================= */}
      <div className="relative z-10 w-full py-20 md:py-28 px-6 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,255,136,0.15)_0%,_rgba(0,0,0,1)_70%)] flex flex-col items-center justify-center text-center border-t border-[#00ff88]/10 overflow-hidden">
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-2xl relative z-10"
         >
            <div className="w-12 h-12 rounded-full bg-[#00ff88]/10 flex items-center justify-center text-[#00ff88] text-lg mx-auto mb-5 border border-[#00ff88]/30 shadow-[0_0_15px_rgba(0,255,136,0.2)]">
              <FaLeaf />
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-4">
              Ready to <br/> <span className="text-[#00ff88]">Innovate?</span>
            </h2>
            <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed mb-6">
              Whether you need a full-stack application or a robust backend engine, I'm available for freelance work and full-time roles.
            </p>
            <motion.a 
              href="/hire"
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-2 bg-[#00ff88] hover:bg-white text-black font-bold text-[10px] uppercase tracking-[0.2em] rounded-lg px-5 py-3 transition-all shadow-[0_0_15px_rgba(0,255,136,0.3)]"
            >
              <FiExternalLink className="text-[12px]" /> Contact Me
            </motion.a>
         </motion.div>
      </div>

      {/* 🔥 Custom Keyframes 🔥 */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left { animation: scroll-left 30s linear infinite; }
        .animate-scroll-left-slow { animation: scroll-left 40s linear infinite; }
        .animate-scroll-right { animation: scroll-right 35s linear infinite; }
        .animate-scroll-right-slow { animation: scroll-right 45s linear infinite; }
        .pause-animation { animation-play-state: paused; }
        @import url('https://fonts.googleapis.com/css2?family=Signatura&display=swap');
      `}} />

    </div>
  );
}

// ── Reusable Component: Carousel Card ──
function CarouselCard({ project }) {
  return (
    <div className="w-[280px] md:w-[320px] h-[100px] md:h-[120px] bg-[#0a0a0a] rounded-xl border border-white/5 flex overflow-hidden hover:border-[#00ff88]/50 hover:shadow-[0_0_20px_rgba(0,255,136,0.2)] transition-all duration-300 cursor-pointer">
      <div className="w-[100px] md:w-[120px] h-full relative overflow-hidden shrink-0 bg-black">
          <img src={project.img} alt={project.title} className="w-full h-full object-cover opacity-90 transition-all duration-500" />
      </div>
      <div className="p-3 flex flex-col justify-center flex-1">
          <div className="mb-1">
            <span className="inline-block border border-[#00ff88]/30 text-[#00ff88] text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm bg-[#00ff88]/5">
              {project.category}
            </span>
          </div>
          <h3 className="text-white font-extrabold text-sm group-hover:text-[#00ff88] transition-colors leading-tight mb-1 truncate">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {project.tags.slice(0,2).map(tag => (
              <span key={tag} className="text-[#a3e635] text-[6px] md:text-[7px] font-medium bg-[#a3e635]/10 px-1.5 py-0.5 rounded">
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
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="w-full h-full group flex flex-row items-center justify-between p-3 md:p-4 rounded-2xl bg-white/[0.015] backdrop-blur-2xl border border-white/[0.05] border-t-white/[0.12] shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:border-[#a3e635]/90 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(0,255,136,0.1)] transition-all duration-500 cursor-pointer relative overflow-hidden"
    >
       <div className="absolute inset-0 bg-gradient-to-r from-[#00ff88]/0 via-[#00ff88]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

       <div className="flex items-center gap-3 relative z-10 w-full overflow-hidden">
          
          <div className="hidden lg:block w-0 overflow-hidden group-hover:w-16 transition-all duration-500 h-10 rounded-lg bg-black shrink-0 shadow-inner">
             <img src={item.img} alt="thumb" className="w-full h-full object-cover opacity-80" />
          </div>

          <div className="flex-1 min-w-0">
             <h3 className="text-sm md:text-base font-bold text-white/90 group-hover:text-[#00ff88] transition-colors mb-0.5 truncate">{item.title}</h3>
             <div className="flex flex-wrap items-center gap-1.5">
               <span className="text-[#00ff88] text-[7px] md:text-[8px] uppercase tracking-widest font-bold">{item.category}</span>
               <span className="w-0.5 h-0.5 rounded-full bg-white/20 hidden md:block" />
               <div className="flex flex-wrap gap-1">
                 {item.tags.map(t => <span key={t} className="text-gray-400/80 text-[7px] md:text-[8px] bg-white/5 border border-white/5 px-1.5 py-0.5 rounded-md">{t}</span>)}
               </div>
             </div>
          </div>
       </div>
       
       <div className="flex items-center relative z-10 justify-end shrink-0 ml-2">
          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#00ff88] group-hover:border-[#00ff88] group-hover:text-black transition-all bg-white/[0.02] backdrop-blur-md">
             <FiArrowRight className="text-xs md:text-sm -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
          </div>
       </div>
    </motion.div>
  );
}