import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaHeart, FaCertificate, FaTrophy, FaHandsHelping } from 'react-icons/fa';
import { FiArrowLeft, FiExternalLink } from 'react-icons/fi';
import Navbar from '../../Components/shared/Navbar';

export default function AchievementsPage() {
  // ── ১. Certificates Data (আপনার দেওয়া ডেটা) ──
  const certificates = [
    { id: 1, type: "title", title: "Certificates", subtitle: "Verified Credentials", colSpan: "col-span-2 md:col-span-2", rowSpan: "row-span-2" },
    { id: 2, type: "image", src: "/certificate/Screenshot 2026-02-25 145731.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
    { id: 3, type: "image", src: "/certificate/Screenshot 2026-02-25 145756.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
    { id: 4, type: "image", src: "/certificate/Screenshot 2026-02-25 145820.png", colSpan: "col-span-1", rowSpan: "row-span-2" },
    { id: 5, type: "image", src: "/certificate/Screenshot 2026-02-25 145841.png", colSpan: "col-span-2", rowSpan: "row-span-1" },
    { id: 6, type: "image", src: "/certificate/Screenshot 2026-02-25 145900.png", colSpan: "col-span-2", rowSpan: "row-span-1" },
  ];

  // ── ২. Awards Data ──
  const awards = [
    { id: 1, title: "1st Runner Up - Hackathon", event: "National Tech Fest 2025", desc: "Developed an AI-based healthcare solution within 24 hours.", icon: <FaTrophy />, color: "text-yellow-400", bgGlow: "group-hover:shadow-[0_0_30px_rgba(250,204,21,0.15)]" },
    { id: 2, title: "Best Research Paper", event: "IEEE Conference 2024", desc: "Awarded for the publication on Federated Learning in Disease Detection.", icon: <FaAward />, color: "text-orange-500", bgGlow: "group-hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]" },
    { id: 3, title: "Top Coder Award", event: "University Programming Contest", desc: "Ranked 1st among 500+ participants in problem-solving.", icon: <FaCertificate />, color: "text-cyan-400", bgGlow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]" },
  ];

  // ── ৩. Volunteer Experience Data ──
  const volunteerWork = [
    { id: 1, role: "Lead Organizer", org: "Tech Club Fest", year: "2024 - Present", desc: "Managed a team of 50+ members to organize national-level tech events, workshops, and seminars.", icon: <FaHandsHelping /> },
    { id: 2, role: "AI Mentor", org: "Community Coding Bootcamp", year: "2023", desc: "Taught Python and basic Machine Learning concepts to 100+ underprivileged students.", icon: <FaHeart /> },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030008] text-white font-sans overflow-x-hidden pb-20">
      
      {/* ── Background Ambient Glows ── */}
      <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-indigo-600/10 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-600/10 blur-[150px] pointer-events-none z-0" />
      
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
          Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">Impact</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base font-medium max-w-2xl">
          A showcase of my continuous learning, recognized achievements, and contributions to the community.
        </p>
      </div>


      <div className="relative z-30 max-w-7xl mx-auto px-4 md:px-10 lg:px-20 flex flex-col gap-20">
        
        {/* ==============================================
            SECTION 1: CERTIFICATES (Bento Grid)
        ============================================== */}
        <section>
          <div className="w-full grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-3">
            {certificates.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={cert.type === 'image' ? { scale: 1.02, zIndex: 40 } : {}}
                transition={{ duration: 0.3 }}
                className={`${cert.colSpan} ${cert.rowSpan} relative overflow-hidden group/item rounded-2xl md:rounded-[2rem] border border-white/5 bg-[#0a0514]`}
              >
                {cert.type === 'title' ? (
                  <div className="w-full h-full flex flex-col justify-center items-start p-6 md:p-10 relative overflow-hidden">
                    {/* Dots Background */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
                    
                    <div className="relative z-10">
                      <span className="text-gray-400 text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2 block">
                        {cert.subtitle}
                      </span>
                      <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-yellow-400 drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                          {cert.title}
                        </span>
                        <br />
                        <span className="text-white">& Accolades</span>
                      </h3>
                      <div className="mt-6 w-16 md:w-24 h-[4px] bg-gradient-to-r from-orange-500 to-transparent rounded-full shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
                    </div>
                    {/* Corner Gradient Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/20 blur-[50px] rounded-full" />
                  </div>
                ) : (
                  <div className="w-full h-full relative cursor-pointer">
                    <img
                      src={cert.src}
                      alt="Certification"
                      className="w-full h-full object-cover opacity-70 group-hover/item:opacity-100 transition-all duration-700"
                      onError={(e) => { e.target.src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop"; }} // Fallback image
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover/item:opacity-100 transition-all duration-300">
                       <FiExternalLink />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>


        {/* ==============================================
            SECTION 2: AWARDS & HONORS
        ============================================== */}
        <section>
          <div className="mb-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 text-2xl">
              <FaTrophy />
            </div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">Awards & Honors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`group relative p-6 md:p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-md overflow-hidden transition-all duration-300 hover:bg-white/[0.05] hover:-translate-y-2 ${award.bgGlow}`}
              >
                {/* Glow behind icon */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full group-hover:bg-white/10 transition-colors" />
                
                <div className={`text-4xl mb-6 ${award.color} drop-shadow-[0_0_15px_currentColor]`}>
                  {award.icon}
                </div>
                <h3 className="text-xl font-bold text-white leading-snug mb-2">{award.title}</h3>
                <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-4">{award.event}</p>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">{award.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>


        {/* ==============================================
            SECTION 3: VOLUNTEER & LEADERSHIP
        ============================================== */}
        <section>
          <div className="mb-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 text-2xl">
              <FaHandsHelping />
            </div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">Volunteer & Leadership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {volunteerWork.map((vol, index) => (
              <motion.div
                key={vol.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative flex flex-col sm:flex-row gap-6 p-6 md:p-8 rounded-[2rem] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 backdrop-blur-md hover:border-white/10 transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#0a0514] border border-white/10 flex items-center justify-center text-2xl text-pink-400 shadow-xl shrink-0 group-hover:scale-110 transition-transform">
                  {vol.icon}
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                    <h3 className="text-xl font-bold text-white">{vol.role}</h3>
                    <span className="hidden sm:block text-gray-600">•</span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/5 text-gray-300 w-fit">{vol.year}</span>
                  </div>
                  <h4 className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-3">{vol.org}</h4>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed">{vol.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}