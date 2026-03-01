import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGithub, FaLinkedinIn, FaKaggle, FaMediumM, FaTwitter, 
  FaRegHeart, FaRetweet, FaRegComment,FaRegStar,FaCodeBranch , FaShareSquare, 
  FaRegThumbsUp, FaCheckCircle
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { FiArrowLeft, FiMoreHorizontal, FiLink2, FiArrowUpRight } from 'react-icons/fi';import Navbar from '../../Components/shared/Navbar';

export default function CreativeConnect() {
  
  // ── Social Media & Logo Boxes Data (Asymmetrical Layout) ──
  const socialPosts = [
    {
      id: 1,
      type: "logo",
      bigIcon: <FaMediumM className="text-[80px] lg:text-[100px] text-white group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-500 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]" />,
      link: "#",
      // Small Square
      gridClass: "col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1" 
    },
    {
      id: 2,
      type: "linkedin",
      platform: "LinkedIn",
      icon: <FaLinkedinIn />,
      color: "#0A66C2",
      pfp: "/WhatsApp Image 2026-01-01 at 12.08.27 AM.jpeg",
      username: "Eshtiaque Ahmed",
      role: "AI/ML Engineer",
      time: "2h • Edited",
      content: "Thrilled to share my latest research on Privacy-Preserving Disease Detection! 🚀\nBy combining Vision Transformers (ViT) with Split Federated Learning, we can collaboratively train medical AI without sharing raw data.Thrilled to share my latest research on Privacy-Preserving Disease Detection! 🚀\nBy combining Vision Transformers (ViT) with Split Federated Learning, we can collaboratively train medical AI without sharing raw data.Thrilled to share my latest research on Privacy-Preserving Disease Detection! 🚀\nBy combining Vision Transformers (ViT) with Split Federated Learning, we can collaboratively train medical AI without sharing raw data.",
      // postImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      link: "#",
      // Tall Rectangle (takes 2 rows)
      gridClass: "col-span-1 md:col-span-1 lg:col-span-1 md:row-span-2 lg:row-span-2" 
    },
    {
      id: 3,
      type: "intro", // Gmail / Hero Intro Box
      link: "mailto:est.ahmed111@gmail.com",
      // Wide Rectangle (takes 2 columns)
      gridClass: "col-span-1 md:col-span-2 lg:col-span-2 lg:row-span-1" 
    },
    {
      id: 4,
      type: "twitter",
      platform: "Twitter / X",
      icon: <FaTwitter />,
      color: "text-white",
      pfp: "/WhatsApp Image 2026-01-01 at 12.08.27 AM.jpeg",
      username: "Eshtiaque",
      handle: "@eshtiaque_ai",
      time: "Feb 28",
      content: "Just deployed 'Health-ease' on Vercel! ⚡️\nBuilt a Multi-Tool Medical AI Agent using LangChain & Groq.",
      stats: { replies: 5, retweets: 24, likes: 108 },
      link: "#",
      // Small Square
      gridClass: "col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1"
    },
    {
      id: 5,
      type: "logo",
      bigIcon: <FaKaggle className="text-[80px] lg:text-[100px] text-[#20BEFF] group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-500 drop-shadow-[0_0_30px_rgba(32,190,255,0.4)]" />,
      link: "#",
      // Small Square
      gridClass: "col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1" 
    },
    {
      id: 6,
      type: "github", // 🔥 Changed back to post type
      platform: "GitHub",
      icon: <FaGithub />,
      color: "#ffffff",
      pfp: <FaGithub/>,
      username: "Eshtiaque Ahmed",
      role: "@eshtiaque_ai",
      repoName: "Bangla-AI-Chatbot",
      content: "A RAG-based conversational agent built with Llama 3.1 & Streamlit, fine-tuned for native Bengali interactions.",
      language: "Python",
      langColor: "bg-[#f1e05a]",
      stats: { stars: 45, forks: 12 }, 
      link: "#",
      // Small Square
      gridClass: "col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1" 
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const postVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  // ── Helper Function to Render Content Based on Type ──
  const renderCardContent = (post) => {
    switch (post.type) {
      
      // 🔵 STANDARD POST: LINKEDIN
      case "linkedin":
        return (
          <>
            <div className="px-5 py-4 flex justify-between items-start -mb-2 shrink-0">
               <div className="flex gap-3">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden border border-white/10">
                     <img src={post.pfp} alt="Profile" className="w-full h-full object-cover"/>
                  </div>
                  <div className="mt-0.5">
                     <h4 className="font-bold text-white text-sm lg:text-[14px] leading-tight hover:text-blue-400 cursor-pointer">{post.username} <FaCheckCircle className="inline text-blue-400 text-[10px] ml-0.5"/></h4>
                     <p className="text-[10px] lg:text-[11px] text-gray-400 mt-0.5">{post.role}</p>
                  </div>
               </div>
               <button className="text-gray-600 hover:text-white transition-colors p-1">
                 <FiMoreHorizontal className="text-lg" />
               </button>
            </div>
            <div className="p-5 flex flex-col flex-1 justify-between">
               <div className="flex flex-col flex-1">
                  <p className="text-[12px] md:text-[13px] text-gray-300 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                  {/* <div className="w-full flex-1 min-h-[100px] mt-4 rounded-xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors">
                     <img src={post.postImage} alt="Post Media" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div> */}
               </div>
               <div className="flex justify-between items-center text-[11px] text-gray-500 border-t border-white/5 pt-3 mt-4 -mx-2 px-2">
                 <button className="flex items-center gap-1.5 text-gray-400 hover:text-blue-500 transition-colors font-medium"><FaRegThumbsUp className="text-sm"/> Like</button>
                 <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors font-medium"><FaRegComment className="text-sm"/> Comment</button>
                 <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors font-medium"><FaShareSquare className="text-sm"/> Share</button>
               </div>
            </div>
          </>
        );

      // 🐦 STANDARD POST: TWITTER
      case "twitter":
        return (
          <div className="p-5 flex gap-3 md:gap-4 h-full">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-white/10 group-hover:border-white/30 transition-colors">
               <img src={post.pfp} alt={post.username} className="w-full h-full object-cover"/>
            </div>
            <div className="flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <h4 className="font-bold text-white text-sm hover:text-[#1DA1F2] cursor-pointer transition-colors leading-none">{post.username} <FaCheckCircle className="inline text-[#1DA1F2] text-[10px] ml-0.5"/></h4>
                  <span className="text-gray-500 text-[11px] mt-[1px]">{post.handle}</span>
                </div>
                <p className="text-[13px] md:text-[14px] text-gray-300 leading-relaxed whitespace-pre-wrap">{post.content}</p>
              </div>
              <div className="flex justify-between items-center text-gray-500 w-full border-t border-white/5 pt-2 mt-2">
                <button className="flex items-center gap-1.5 hover:text-[#1DA1F2] transition-colors text-xs"><FaRegComment /> {post.stats.replies}</button>
                <button className="flex items-center gap-1.5 hover:text-green-400 transition-colors text-xs"><FaRetweet /> {post.stats.retweets}</button>
                <button className="flex items-center gap-1.5 hover:text-pink-500 transition-colors text-xs"><FaRegHeart /> {post.stats.likes}</button>
              </div>
            </div>
          </div>
        );

        case "github":
        return (
          <>
            <div className="px-5 py-4 flex justify-between items-start -mb-2 shrink-0">
               <div className="flex gap-3">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden border border-white/10 bg-white/5">
                      {/* <img src={post.pfp} alt="Profile" className="w-full h-full object-cover"/> */}
                     <FaGithub className="text-white w-6 h-6 lg:w-12 lg:h-12" />
                  </div>
                  <div className="mt-0.5">
                     <h4 className="font-bold text-white text-sm lg:text-[14px] leading-tight hover:text-blue-400 cursor-pointer">{post.username}</h4>
                     <p className="text-[10px] lg:text-[11px] text-gray-400 mt-0.5">{post.role}</p>
                  </div>
               </div>
               <button className="text-gray-600 hover:text-white transition-colors p-1">
                 <FiMoreHorizontal className="text-lg" />
               </button>
            </div>
            <div className="p-5 flex flex-col flex-1 justify-between">
               <div>
                 <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-bold text-blue-400 text-[13px] hover:underline cursor-pointer truncate">
                       <span className="text-gray-400 font-normal">Eshtiaque_ai / </span>
                       <span className="text-white">{post.repoName}</span>
                    </h4>
                    <span className="px-2 py-0.5 rounded-full border border-white/10 text-[8px] text-gray-500 ml-auto font-bold uppercase bg-white/[0.02]">Public</span>
                 </div>
                 <p className="text-[12px] md:text-[13px] text-gray-400 leading-relaxed line-clamp-3">{post.content}</p>
               </div>
               <div className="flex items-center gap-4 text-xs text-gray-500 mt-2 border-t border-white/5 pt-3">
                  <div className="flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-full ${post.langColor}`}></span> <span className="text-gray-300">{post.language}</span></div>
                  <div className="flex items-center gap-1.5 hover:text-blue-400 cursor-pointer transition-colors"><FaRegStar /> {post.stats.stars}</div>
                  <div className="flex items-center gap-1.5 hover:text-blue-400 cursor-pointer transition-colors"><FaCodeBranch /> {post.stats.forks}</div>
               </div>
            </div>
          </>
        );

// ✉️ HERO INTRO BOX (GMAIL + TEXT)
      case "intro":
        return (
          <a href={post.link} className="flex flex-row items-center w-full h-full p-4 md:p-6 lg:p-8 cursor-pointer relative overflow-hidden group/intro">
             {/* Glow Effect behind Gmail Logo (Now moved to the right) */}
             <div className="absolute top-1/2 right-[10%] lg:right-[15%] -translate-y-1/2 w-32 h-32 bg-red-500/20 blur-[50px] rounded-full pointer-events-none group-hover/intro:bg-red-500/30 transition-colors duration-500" />
             
             {/* ── Left Side: The Digital Footprint Title ── */}
             <div className="w-[55%] md:w-[65%] lg:w-[65%] pr-4 md:pr-6 lg:pr-8 border-r border-white/10 flex flex-col justify-center relative z-10">
                 <h1 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white leading-[1.1]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Digital <br className="hidden lg:block"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.3)]">Footprint.</span>
                 </h1>
                 <p className="text-gray-400 text-[10px] md:text-sm lg:text-base mt-2 lg:mt-4 font-light leading-relaxed max-w-sm">
                    My thoughts, projects, and professional network updates.
                 </p>
             </div>

             {/* ── Right Side: Logo, Email, and Slim Msg Box ── */}
             <div className="w-[45%] md:w-[35%] lg:w-[35%] pl-4 md:pl-6 lg:pl-8 flex flex-col justify-center items-center relative z-10 gap-2 md:gap-3">
                 
                 {/* 1. Custom Gmail Image (Replaced SiGmail) */}
                 <img 
                   src="/gmail.png" 
                   alt="Gmail" 
                   className="w-14 h-14 md:w-16 md:h-16 lg:w-[75px] lg:h-[75px] object-contain opacity-90 group-hover/intro:scale-110 group-hover/intro:-translate-y-1 transition-all duration-500 drop-shadow-[0_0_20px_rgba(234,67,53,0.5)]" 
                 />
                 
                 {/* 2. Email Text */}
                 <span className="text-[9px] md:text-[11px] text-slate-300 font-normal tracking-widest w-full text-center truncate">
                   est.ahmed111@gmail.com
                 </span>
                 
                 {/* 3. Slim Message Box with Round Arrow Button */}
                 <div className="w-full max-w-[180px] flex items-center  border border-white/30 rounded-full  mt-2 group-hover/intro:border-white group-hover/intro:shadow-[0_0_15px_rgba(234,67,53,0.2)] transition-all duration-500">
                   <span className="flex-1 text-[8px] md:text-[10px] text-gray-500 px-3 truncate text-left">
                     Send message...
                   </span>
                   <div className="w-6 h-6 md:w-8 md:h-8 shrink-0 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-400 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)] transition-all duration-500 backdrop-blur-sm group-hover/intro:rotate-45 group-hover/intro:border-white group-hover/intro:bg-blue-500/20 group-hover/intro:text-white group-hover/intro:shadow-[0_0_15px_rgba(234,67,53,0.3)]">
  <FiArrowUpRight className="text-xs md:text-sm" />
</div>
                 </div>
              </div>
          </a>
        );

      // 🎨 PURE LOGO BOXES (MEDIUM, KAGGLE, GITHUB)
      case "logo":
        return (
          <a href={post.link} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center w-full h-full relative z-10 cursor-pointer">
             {post.bigIcon}
          </a>
        );

      default:
        return null;
    }
  };

  return (
    // 🔥 No-Scroll Wrapper for Desktop (h-[100dvh] overflow-hidden) 🔥
    <div className="relative h-auto lg:h-[100dvh] w-full bg-[#030005] text-white font-sans flex flex-col lg:overflow-hidden selection:bg-blue-500 selection:text-white">
      
      {/* Background Ambient Glow */}
      <div className="fixed top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/20 blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] pointer-events-none z-0" />
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-0" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      {/* ── 1. Navbar (Shrink-0) ── */}
      <div className="relative z-50 w-full flex justify-center pt-4 md:pt-6 px-4 md:px-10 shrink-0">
        <Navbar />
      </div>

      {/* ── 2. Back Button (Shrink-0) ── */}
      <div className="relative z-40 w-full max-w-[1500px] mx-auto px-4 md:px-10 lg:px-12 mt-6 lg:mt-16 flex justify-start shrink-0 mb-4 lg:mb-1">
        <motion.a 
          href="#"
          whileHover={{ x: -5 }} 
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2  px-2 py-2 text-gray-400 hover:text-white transition-all cursor-pointer text-[16px] font-normal uppercase tracking-widest"
        >
          <FiArrowLeft className="text-base"/> Return 
        </motion.a>
      </div>

      {/* ── 3. Asymmetric Bento Grid Feed (flex-1 prevents scroll on PC) ── */}
      <div className="relative z-30 w-full max-w-[1500px] mx-auto px-4 md:px-10 lg:px-12 flex-1 min-h-0 pb-10 lg:pb-8 flex flex-col">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          // 🔥 The Magic: 4 Columns, 2 Rows Asymmetric Grid 🔥
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 lg:gap-5 h-full"
        >
          {socialPosts.map((post) => (
            <motion.div
              key={post.id}
              variants={postVariants}
              whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.25)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
              className={`relative w-full h-full rounded-[1.5rem] overflow-hidden  backdrop-blur-lg shadow-xl group transition-all duration-500 flex flex-col ${post.gridClass}`}
            >
              
              {/* Header: Platform Identify (Only for standard posts, hidden for Intro & Logo) */}
              {(post.type === "twitter" || post.type === "linkedin") && (
                <div className="px-5 py-2.5 border-b border-white/5 flex justify-between items-center bg-white/[0.02] shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base" style={{ color: post.color }}>{post.icon}</span>
                    <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mt-0.5">{post.platform}</span>
                  </div>
                  <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors p-1">
                    <FiLink2 className="text-sm lg:text-base" />
                  </a>
                </div>
              )}

              {/* Card Content Render Function */}
              {renderCardContent(post)}
              
            </motion.div>
          ))}
        </motion.div>
      </div>

    </div>
  );
}