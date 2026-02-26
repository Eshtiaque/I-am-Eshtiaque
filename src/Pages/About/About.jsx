import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaArrowLeft, FaGraduationCap, FaFlagCheckered, FaBrain, FaGithub, FaTrophy, FaHeart } from 'react-icons/fa';
import { SiPython, SiTensorflow, SiReact, SiMongodb, SiNodedotjs } from 'react-icons/si';
import StatsCard from '../Home/Section/StatsCard';
import ResumeCards from '../Home/Section/ResumeCards';
import ConnectCard from '../Home/Section/ConnectCard';
import ContactCard from '../Home/Section/ContactCard';
import Navbar from '../../Components/shared/Navbar';
import Skill from '../Home/Section/Skill';
import ClubCard from '../Home/Section/ClubCard';
import AchievementCard from '../Home/Section/AchievementCard';
import EducationCard from '../Home/Section/EducationCard';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#050505] relative text-white">
      
      {/* Glows */}
      <div className="fixed top-0 right-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-orange-600/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-orange-600/10 blur-[60px] md:blur-[100px] rounded-full pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none z-0" />

      {/* FIXED RIGHT SIDEBAR */}
      <div className="hidden lg:flex flex-col gap-4 fixed top-8 right-8 xl:right-16 w-[28%] xl:w-[23%] z-30">
        <StatsCard delay={1.2} className="lg:h-48  shadow-2xl border-white/[0.05] bg-white/[0.02] backdrop-blur-sm" />
        <ResumeCards delay={1.0} className="lg:h-32 shadow-2xl border-white/[0.05] bg-white/[0.02] backdrop-blur-sm" />
        <ConnectCard delay={1.3} className="shadow-2xl border-white/[0.05] bg-white/[0.02] backdrop-blur-sm" />
        <ContactCard delay={1.4} className="shadow-2xl border-white/[0.05] bg-white/[0.02] backdrop-blur-sm" />
      </div>

      {/* LEFT SCROLL AREA */}
      <div className="w-full lg:w-[68%] xl:w-[72%] p-4 md:p-8 lg:p-12 pt-24 md:pt-32 relative z-10">
        <div className="max-w-[950px] space-y-14 mb-28">

          {/* BACK BUTTON */}
          <div>
            {/* <a href="/" className="inline-flex items-center gap-3 text-sm font-medium text-gray-400 hover:text-white transition-colors group w-fit">
              <div className="p-2.5 rounded-full bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:border-orange-500/30 transition-all duration-300">
                <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform duration-300 text-orange-400 group-hover:text-orange-300" />
              </div>
              <span className="tracking-widest uppercase text-[10px] font-bold text-gray-300 group-hover:text-white">Back to Home</span>
            </a> */}
            <Navbar theme="orange"/>
          </div>

          {/* ── HERO HEADER ── */}
          <section>
            <p className="text-orange-400 lg:pt-5 tracking-[0.3em] uppercase text-xs font-bold mb-4">Who I Am</p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 uppercase leading-none drop-shadow-2xl">
              About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-orange-500 animate-gradient-x drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                Me.
              </span>
            </h1>
            <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-white/50 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)] mb-10" />

            {/* Intro */}
            <div className="bg-white/[0.02] border border-white/[0.05] p-6 md:p-8 rounded-[2rem] backdrop-blur-md relative overflow-hidden group shadow-2xl hover:border-orange-500/20 transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light relative z-10">
                I'm <span className="text-white font-bold tracking-wide">Eshtiaque Ahmed</span> — a final-year CSE student at{' '}
                <span className="text-orange-400 font-bold bg-orange-400/10 px-2 py-0.5 rounded-md">BUBT</span>, deeply passionate about
                the intersection of <span className="text-white font-semibold">Artificial Intelligence</span> and{' '}
                <span className="text-white font-semibold">Modern Web Engineering</span>. I don't just write code — I architect
                intelligent systems that solve real-world problems, from federated disease detection models to full-stack AI-powered applications.
              </p>
            </div>
          </section>

          {/* ── MY STORY ── */}
          <section className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-orange-400 tracking-[0.25em] uppercase text-[11px] font-bold">My Story</span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="bg-white/[0.02] border border-white/[0.05] p-6 md:p-8 rounded-3xl space-y-4 hover:border-orange-500/10 transition-colors duration-500">
              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light">
                My journey into tech started with a simple curiosity — <em className="text-white not-italic font-medium">"how does a machine learn?"</em> That question sent me down a rabbit hole of neural networks, mathematics, and countless late-night debugging sessions. What began as curiosity quickly became an obsession.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light">
                During my undergrad at <span className="text-orange-400 font-semibold">BUBT</span>, I realized that understanding AI wasn't enough — I wanted to <span className="text-white font-medium">build things people could actually use</span>. That's when I dove into the MERN Stack, learning to bridge the gap between a trained model and a polished user-facing product. Today, I build end-to-end: from data pipelines to deployment, from REST APIs to responsive UIs.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light">
                My thesis research on <span className="text-white font-medium">Split Federated Learning for disease detection</span> using Vision Transformers represents my most ambitious work yet — combining cutting-edge ML architecture with privacy-preserving distributed computing. It's been challenging, humbling, and deeply rewarding.
              </p>
            </div>
          </section>

          {/* ── WHAT I DO ── */}
          <section className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-orange-400 tracking-[0.25em] uppercase text-[11px] font-bold">What I Do</span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-7 rounded-3xl hover:border-orange-500/30 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[50px] rounded-full group-hover:bg-orange-500/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-5 text-orange-400 group-hover:scale-110 transition-transform duration-500">
                    <FaBrain size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">AI / ML Research</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    Specializing in <span className="text-gray-200">Computer Vision</span> and <span className="text-gray-200">Deep Learning</span>. My work involves Vision Transformers (ViT), Federated Learning, and building models that perform reliably in resource-constrained environments.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-7 rounded-3xl hover:border-white/20 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[50px] rounded-full group-hover:bg-white/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-5 text-white group-hover:scale-110 transition-transform duration-500">
                    <FaRocket size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Full-Stack Development</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    End-to-end web apps with the <span className="text-gray-200">MERN Stack</span>. From designing MongoDB schemas to crafting pixel-perfect React UIs — I handle the full lifecycle. I also build <span className="text-gray-200">AI agents</span> using LangChain and Groq.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-7 rounded-3xl hover:border-orange-500/30 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[50px] rounded-full group-hover:bg-orange-500/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-5 text-orange-400 group-hover:scale-110 transition-transform duration-500">
                    <FaGraduationCap size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Academic Excellence</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    Final year at <span className="text-gray-200">BUBT</span>, currently in thesis defense preparation. I approach academic challenges the same way I approach engineering problems — with rigor, curiosity, and an obsession for getting it right.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-7 rounded-3xl hover:border-white/20 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[50px] rounded-full group-hover:bg-white/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-5 text-white group-hover:scale-110 transition-transform duration-500">
                    <FaFlagCheckered size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Beyond The Screen</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    When I step away from the terminal, you'll find me glued to a <span className="text-gray-200">Formula 1</span> race — analyzing strategy as obsessively as I analyze model architectures. I also enjoy solving logical puzzles and exploring system design concepts for fun.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* ── TECH STACK ── */}
          {/* <section className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-orange-400 tracking-[0.25em] uppercase text-[11px] font-bold">Tech Stack</span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="bg-white/[0.02] border border-white/[0.05] p-6 md:p-8 rounded-3xl hover:border-orange-500/10 transition-colors duration-500">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: <SiPython size={20} />, name: 'Python', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
                  { icon: <SiTensorflow size={20} />, name: 'TensorFlow / PyTorch', color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
                  { icon: <SiReact size={20} />, name: 'React.js', color: 'text-cyan-400', bg: 'bg-cyan-400/10 border-cyan-400/20' },
                  { icon: <SiNodedotjs size={20} />, name: 'Node.js', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' },
                  { icon: <SiMongodb size={20} />, name: 'MongoDB', color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20' },
                  { icon: <FaGithub size={20} />, name: 'Git / GitHub', color: 'text-white', bg: 'bg-white/10 border-white/20' },
                ].map((tech, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-colors duration-300 group">
                    <div className={`w-9 h-9 rounded-xl ${tech.bg} border flex items-center justify-center ${tech.color} group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                      {tech.icon}
                    </div>
                    <span className="text-gray-300 text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section> */}

          {/* ── VALUES ── */}
          <section className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-orange-400 tracking-[0.25em] uppercase text-[11px] font-bold">What Drives Me</span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="bg-white/[0.02] border border-white/[0.05] p-6 md:p-8 rounded-3xl space-y-5 hover:border-orange-500/10 transition-colors duration-500">
              {[
                { icon: <FaTrophy className="text-orange-400" size={14} />, title: 'Excellence over shortcuts', desc: 'I believe in doing things right the first time — clean code, well-documented models, and thoughtful architecture decisions.' },
                { icon: <FaBrain className="text-orange-400" size={14} />, title: 'Curiosity as a compass', desc: 'Every project starts with a question. I follow that question until I truly understand the answer, not just implement a solution.' },
                { icon: <FaHeart className="text-orange-400" size={14} />, title: 'Impact over output', desc: 'Lines of code mean nothing without real-world value. I measure my work by the problems it solves and the people it helps.' },
                { icon: <FaCode className="text-orange-400" size={14} />, title: 'Continuous learning', desc: 'The field moves fast. I embrace that — staying sharp through research papers, open source contributions, and constant experimentation.' },
              ].map((val, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">{val.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── CLOSING NOTE ── */}
          <section>
            <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 p-6 md:p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 blur-[80px] rounded-full" />
              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light relative z-10">
                I'm currently <span className="text-white font-semibold">open to opportunities</span> — research collaborations, internships, or full-time roles where I can contribute meaningfully and keep growing. If you're building something exciting at the intersection of AI and the web,{' '}
                <span className="text-orange-400 font-semibold">let's talk</span>.
              </p>
            </div>
          </section>

        </div>
      </div>

    </div>
  );
};

export default AboutPage;