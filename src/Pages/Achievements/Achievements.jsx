import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaAward, FaCertificate, FaTrophy, FaHandsHelping, FaServer } from 'react-icons/fa';
import { FiArrowLeft, FiArrowDownRight } from 'react-icons/fi';
import Navbar from '../../Components/shared/Navbar';

export default function AchievementsPage() {
  // ── ১. Certificates Data (Total 6) ──
  const certificates = [
    { 
      id: 1, 
      num: "01",
      title: "Machine Learning", 
      provider: "Stanford University", 
      desc: "An in-depth exploration of modern AI, covering supervised and unsupervised learning, and advanced algorithmic implementations.", 
      src: "/certificate/Screenshot 2026-02-25 145731.png" 
    },
    { 
      id: 2, 
      num: "02",
      title: "Deep Learning Masterclass", 
      provider: "DeepLearning.AI", 
      desc: "Structured education on complex neural architectures, bringing vectorized neural networks and deep model optimization to the forefront.", 
      src: "/certificate/Screenshot 2026-02-25 145756.png" 
    },
    { 
      id: 3, 
      num: "03",
      title: "Algorithms & Data Structures", 
      provider: "University of California", 
      desc: "Gaining rigorous analytical skills with advanced implementations of core structures like trees, graphs, and sorting algorithms.", 
      src: "/certificate/Screenshot 2026-02-25 145820.png" 
    },
    { 
      id: 4, 
      num: "04",
      title: "Federated Learning Masters", 
      provider: "Global AI Summit", 
      desc: "Deep diving into decentralized model training paradigms with focus on strict data privacy and security protocols.", 
      src: "/certificate/Screenshot 2026-02-25 145841.png" 
    },
    { 
      id: 5, 
      num: "05",
      title: "Digital Twin Analytics", 
      provider: "Tech Symposium 2025", 
      desc: "Mastering the creation of virtual replicas for physical systems to perform predictive analytics and real-time monitoring.", 
      src: "/certificate/Screenshot 2026-02-25 145900.png" 
    },
    { 
      id: 6, 
      num: "06",
      title: "Advanced NLP & LLMs", 
      provider: "Hugging Face Institute", 
      desc: "Fine-tuning large language models and transformer architectures to solve complex natural language processing tasks.", 
      src: "/certificate/Screenshot 2026-02-25 145731.png" 
    },
    { 
      id: 7, 
      num: "07",
      title: "Digital Twin Analytics", 
      provider: "Tech Symposium 2025", 
      desc: "Mastering the creation of virtual replicas for physical systems to perform predictive analytics and real-time monitoring.", 
      src: "/certificate/Screenshot 2026-02-25 145900.png" 
    },
  ];

  // ── State for Active Certificate Hover Gallery ──
  const [activeCert, setActiveCert] = useState(certificates[0]);

  // ── ২. Awards Data ──
  const awards = [
    { 
      id: 1, 
      title: "1st Runner Up - Hackathon", 
      event: "BUBT Tech Fest", 
      icon: <FaTrophy />
    }
  ];

  // ── ৩. Volunteer Experience Data ──
  const volunteerWork = [
    { 
      id: 1, 
      role: "Backend Coordinator", 
      committee: "Web & IT Committee",
      org: "IEEE Computer Society Bangladesh Chapter", 
      year: "@eshtiaque", 
      desc: "Leading the core backend architecture and server maintenance, ensuring 99.9% uptime and robust API integration for the national chapter.", 
      icon: <FaServer />,
      logo: "/download.png" 
    }
  ];

  const collageStyles = [
    { top: '5%', left: '15%', rotate: -12, z: 10, width: 'w-24 md:w-32 lg:w-48' },
    { top: '10%', right: '5%', rotate: -12, z: 20, width: 'w-28 md:w-40 lg:w-56' },
    { top: '45%', left: '10%', rotate: -5, z: 30, width: 'w-24 md:w-36 lg:w-52' },
    { top: '40%', right: '10%', rotate: 15, z: 40, width: 'w-32 md:w-44 lg:w-64' },
    { top: '70%', left: '25%', rotate: -8, z: 50, width: 'w-28 md:w-40 lg:w-60' },
    { top: '75%', right: '5%', rotate: 10, z: 20, width: 'w-24 md:w-36 lg:w-48' },
    { top: '-15%', left: '40%', rotate: 5, z: 15, width: 'w-20 md:w-32 lg:w-48' },
  ];

  return (
    // 🔥 Deep Black Editorial Magazine Theme 🔥
    <div className="relative min-h-screen w-full bg-[#030303] text-white font-sans overflow-x-hidden selection:bg-orange-500 selection:text-white pb-20 md:pb-32">
      
      {/* ── Background Glow ── */}
      <div className="fixed top-[-10%] right-[-20%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] bg-orange-600/10 blur-[150px] md:blur-[200px] pointer-events-none z-0 rounded-full" />

      {/* ── Top Navbar & Back Button ── */}
      <div className="relative z-50 w-full pt-4 md:pt-6 px-4 md:px-6 lg:px-12 flex flex-col items-center">
        <Navbar theme='orange'/>
        <div className="w-full max-w-[1400px] mt-6 md:mt-10 flex justify-between items-center relative z-50 ">
          <motion.a 
  href="/"
  whileHover={{ x: -5 }}
  className="flex items-center gap-2 md:gap-3 px-1 py-2 text-gray-400 hover:text-orange-500 transition-colors group cursor-pointer"
>
  <FiArrowLeft className="text-base md:text-xl group-hover:-translate-x-1 transition-transform lg:block md:block hidden" />
  <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] lg:block md:block hidden">Back to base</span>
</motion.a>
          <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-gray-600 lg:block md:block hidden">Edition 2026</span>
        </div>
      </div>
      
      {/* ==============================================
          THE MAGAZINE COVER (Hero Section w/ Collage)
      ============================================== */}
      <div className=" w-full max-w-[1400px] mx-auto px-4 md:px-6 lg:px-12 mt-10 md:mt-16 lg:mt-16 mb-20 md:mb-32 lg:mb-48 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12 lg:gap-8 relative z-10">
          
          {/* ── Left Side: Massive Text ── */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 flex flex-col items-start z-20 -mt-4 lg:mt-0"
          >
            
            {/* ── GLOSSY MARQUEE (Mobile Optimized) ── */}
            <div className="w-full max-w-[95%] md:max-w-full lg:max-w-[85%] overflow-hidden flex whitespace-nowrap mb-6 md:mb-8  backdrop-blur-md rounded-full px-4 md:px-6 py-2.5 md:py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] relative z-50">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
                className="flex gap-4 md:gap-6 whitespace-nowrap font-light uppercase tracking-widest text-gray-400 text-[16px] md:text-sm lg:text-lg items-center"
              >
                <span>Backend Coordinator, Web & IT Committee IEEE Computer Society Bangladesh Chapter</span>
                <span className="text-orange-500">•</span>
                <span>Backend Coordinator, Web & IT Committee IEEE Computer Society Bangladesh Chapter</span>
                <span className="text-orange-500">•</span>
              </motion.div>
            </div>

            <p className="text-orange-500 font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs lg:text-sm mb-4 md:mb-6 flex items-center gap-3 md:gap-4 relative z-50">
              <span className="w-8 md:w-12 h-[2px] bg-orange-500"></span> The Portfolio
            </p>
            
            <h1 className="text-[14vw] md:text-[12vw] lg:text-[8vw] font-black uppercase tracking-tighter leading-[0.9] md:leading-[0.85] text-white mb-6 md:mb-8 text-left relative z-10" style={{ fontFamily: "'Playfair Display', serif" }}>
              Milestones <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-300 italic pr-2 md:pr-4">& Impact.</span>
            </h1>
            
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 lg:gap-12 items-start w-full mt-2 md:mt-4 border-t border-white/10 pt-6 md:pt-8 relative z-50">
              <p className="text-gray-400 text-xs md:text-sm lg:text-base max-w-sm md:max-w-md font-medium leading-relaxed text-left">
                Curated achievements, exclusive academic recognition, and a deep dive into the leadership roles that shape my professional journey.
              </p>
              <FiArrowDownRight className="text-3xl md:text-4xl text-orange-500 animate-bounce hidden md:block shrink-0" />
            </div>
          </motion.div>

          {/* ── Right Side: Scattered Interactive Collage (Mobile Optimized Height) ── */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="w-full lg:w-1/2 h-[35vh] md:h-[45vh] lg:h-[50vh] relative mt-6 md:mt-10 lg:mt-0 z-0 order-last"
          >
            {certificates.map((cert, index) => (
              <motion.img
                key={`collage-${cert.id}`}
                src={cert.src}
                alt={`Certificate ${index}`}
                drag
                dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
                whileHover={{ scale: 1.1, zIndex: 100, filter: "grayscale(0%) brightness(1.1)" }}
                whileTap={{ scale: 1.05 }}
                className={`absolute ${collageStyles[index].width} object-cover rounded-md md:rounded-xl lg:rounded-2xl border border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.8)] cursor-grab active:cursor-grabbing grayscale-[60%] transition-colors duration-500`}
                style={{
                  top: collageStyles[index].top,
                  left: collageStyles[index].left,
                  right: collageStyles[index].right,
                  rotate: collageStyles[index].rotate,
                  zIndex: collageStyles[index].z,
                }}
                onError={(e) => { e.target.src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop"; }}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
               <div className="w-[80%] h-[80%] bg-orange-600/5 blur-[80px] md:blur-[100px] rounded-full" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* ==============================================
          SECTION 1: INTERACTIVE HOVER GALLERY (6 Certificates)
      ============================================== */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-6 lg:px-12 mb-24 md:mb-40">
        
        <div className="flex flex-col lg:flex-row gap-8 md:gap-10 lg:gap-20 relative z-10">
          
          {/* ── Left Side: Massive Image Viewer (Top on Mobile) ── */}
          <div className="w-full lg:w-1/2 h-[30vh] md:h-[40vh] lg:h-[70vh] relative rounded-xl md:rounded-[2rem] overflow-hidden bg-[#0a0a0a] border border-white/10 group shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <AnimatePresence mode='wait'>
              <motion.img
                key={activeCert.id}
                src={activeCert.src}
                alt={activeCert.title}
                initial={{ opacity: 0, scale: 1.1, filter: "grayscale(100%) blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "grayscale(0%) blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "grayscale(100%) blur(10px)" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => { e.target.src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop"; }}
              />
            </AnimatePresence>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-10">
               <motion.div 
                 key={`badge-${activeCert.id}`}
                 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                 className="px-3 md:px-4 py-1.5 md:py-2 bg-orange-500 text-black text-[8px] md:text-[10px] lg:text-xs font-black uppercase tracking-widest backdrop-blur-md rounded-full inline-block"
               >
                 {activeCert.provider}
               </motion.div>
            </div>
          </div>

          {/* ── Right Side: Interactive Index / List (Bottom on Mobile) ── */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center relative z-10 mt-4 md:mt-0">
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 border-b border-white/10 pb-3 md:pb-4">
              <FaCertificate className="text-orange-500 text-xl md:text-2xl" />
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold uppercase tracking-[0.2em] text-gray-300">
                Verified Credentials
              </h3>
            </div>

            <div className="flex flex-col w-full">
              {certificates.map((cert) => {
                const isActive = activeCert.id === cert.id;
                return (
                  <div 
                    key={cert.id} 
                    onMouseEnter={() => setActiveCert(cert)}
                    onClick={() => setActiveCert(cert)}
                    className={`group cursor-pointer py-3 md:py-4 lg:py-5 border-b border-white/5 transition-all duration-500 flex flex-col justify-center relative ${isActive ? 'pl-4 md:pl-6 lg:pl-10' : 'pl-0 hover:pl-2 md:hover:pl-4'}`}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-orange-500 rounded-r-full shadow-[0_0_15px_rgba(249,115,22,0.8)]"
                      />
                    )}

                    <div className="flex items-center gap-4 md:gap-6 lg:gap-8">
                      <span className={`text-lg md:text-2xl lg:text-3xl font-black transition-colors duration-500 ${isActive ? 'text-orange-500' : 'text-gray-700'}`} style={{ fontFamily: "'Playfair Display', serif" }}>
                        {cert.num}
                      </span>
                      <h2 className={`text-base md:text-xl lg:text-3xl font-bold transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`} style={{ fontFamily: "'Playfair Display', serif" }}>
                        {cert.title}
                      </h2>
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden"
                        >
                          <p className="text-[10px] md:text-xs lg:text-sm text-gray-400 mt-2 md:mt-3 ml-8 md:ml-12 lg:ml-16 leading-relaxed max-w-[90%] md:max-w-md">
                            {cert.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* ==============================================
          SECTION 2: AWARDS (Magazine Split Layout)
      ============================================== */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-6 lg:px-12 mb-24 md:mb-40">
        
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-24 items-center relative z-10">
          
          {/* ── Left Side: Paragraph and Awards List ── */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col order-2 lg:order-1"
          >
            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6 mt-6 lg:mt-0">
              <span className="text-orange-500 text-2xl md:text-3xl"><FaTrophy /></span>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                Exclusive Honors
              </h3>
            </div>
            
            <p className="text-gray-400 text-xs md:text-sm lg:text-lg leading-relaxed mb-8 md:mb-10 text-justify border-l-2 border-orange-500 pl-4 md:pl-6">
              Throughout my journey, pushing the boundaries of technology has led to incredible milestones. From engineering rapid solutions under pressure in national hackathons to presenting complex privacy-preserving architectures at prestigious IEEE conferences, these awards are a testament to relentless innovation and dedication.
            </p>

            <div className="flex flex-col gap-6 md:gap-8">
              {awards.map((award, idx) => (
                <div key={idx} className="flex gap-4 md:gap-6 items-start group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-lg md:text-xl text-orange-500 bg-[#0a0a0a] group-hover:bg-orange-500 group-hover:text-black transition-colors shrink-0">
                    {award.icon}
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {award.title}
                    </h4>
                    <p className="text-[8px] md:text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                      {award.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right Side: Massive Featured Image ── */}
          <motion.div 
            initial={{ opacity: 0, filter: "grayscale(100%)" }}
            whileInView={{ opacity: 1, filter: "grayscale(0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="w-full lg:w-1/2 h-[35vh] md:h-[50vh] lg:h-[70vh] rounded-xl md:rounded-[2rem] overflow-hidden bg-[#0a0a0a] border border-white/10 relative group order-1 lg:order-2"
          >
             <img 
                src="/social/pricegiving.jpg" 
                alt="Hackathon Winner" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                onError={(e) => { e.target.src="https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=1000&auto=format&fit=crop"; }}
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 md:from-black/60 to-transparent pointer-events-none" />
          </motion.div>

        </div>
      </div>

      {/* ==============================================
          SECTION 3: VOLUNTEER (The Interview/Leadership Feature)
      ============================================== */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-6 lg:px-12 mb-10 md:mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full bg-[#0a0a0a] border border-white/5 p-6 md:p-10 lg:p-20 relative overflow-hidden rounded-xl md:rounded-[3rem] lg:rounded-[4rem]"
        >
          <div className="absolute top-0 right-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.1)_0%,transparent_70%)] pointer-events-none z-0" />

          <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12 lg:gap-20 relative z-10">
            
            <div className="w-full md:w-1/3 flex flex-col relative z-10">
              <span className="text-orange-500 text-3xl md:text-4xl mb-4 md:mb-6"><FaHandsHelping /></span>
              <h3 className="text-[10px] md:text-sm font-bold uppercase tracking-[0.4em] text-gray-500 mb-4 md:mb-4 border-b border-white/10 pb-3 md:pb-4">
                Leadership
              </h3>
              {volunteerWork.map((vol) => (
                <div key={vol.id} className="mt-2 md:mt-4">
                  {/* 🔥 NEW LOGO IMAGE 🔥 */}
                  {vol.logo && (
                    <img 
                      src={vol.logo} 
                      alt="Organization Logo" 
                      className="h-8 md:h-16 w-auto mb-3 md:mb-4 object-contain  opacity-100 transition-all duration-300"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                  <h4 className="text-xl md:text-2xl font-black text-white mb-1 md:mb-2">{vol.role}</h4>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-1">
                    {vol.committee}
                  </p>
                  <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-gray-500 mb-4 md:mb-6">
                    {vol.org} <br className="hidden lg:block"/> <span className="text-gray-600 mt-1 inline-block lg:ml-0">{vol.year}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full md:w-2/3 flex flex-col justify-center h-full pt-2 md:pt-6 lg:pt-10 relative z-10">
              {volunteerWork.map((vol) => (
                <p key={`desc-${vol.id}`} className="text-lg md:text-2xl lg:text-5xl text-gray-300 leading-[1.5] md:leading-[1.4] lg:leading-[1.3] font-light italic md:not-italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                  "<span className="text-white font-medium">{vol.desc.split(',')[0]}</span>{vol.desc.split(',').length > 1 ? `, ${vol.desc.split(',')[1]}` : ''}"
                </p>
              ))}
            </div>

          </div>
        </motion.div>
      </div>

    </div>
  );
}