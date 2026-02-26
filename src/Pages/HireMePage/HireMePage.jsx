import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FaArrowLeft, FaEnvelope, FaPaperPlane, FaGithub, FaLinkedin,
  FaTwitter, FaFacebook, FaInstagram, FaCheckCircle, FaBriefcase,
  FaCode, FaBrain, FaRocket
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import Navbar from '../../Components/shared/Navbar';

// ─────────────────────────────────────────
// EMAILJS CONFIG — 
// ─────────────────────────────────────────
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/* ─────────────────────────────────────────
   Floating Social Icon
───────────────────────────────────────── */
const FloatIcon = ({ icon, color, style, delay = 0, amplitude = 18, duration = 3 }) => {
  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-2xl backdrop-blur-md shadow-2xl cursor-pointer"
      style={{
        width: 52, height: 52,
        background: `${color}18`,
        border: `1px solid ${color}40`,
        ...style,
      }}
      animate={{ y: [0, -amplitude, 0], rotate: [-4, 4, -4], scale: [1, 1.07, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.2, boxShadow: `0 0 28px ${color}88` }}
    >
      <span style={{ color, fontSize: 22 }}>{icon}</span>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */
const HireMePage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  // ✅ EmailJS send — goes to est.ahmed111@gmail.com
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in Name, Email and Message.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await emailjs.send(
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  {
    user_name:  form.name,      
    from_name:  form.name,      
    from_email: form.email,     
    subject:    form.subject || 'New message from portfolio',
    message:    form.message,
    reply_to:   form.email,    
  },
  EMAILJS_PUBLIC_KEY
);
      setSent(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Something went wrong. Please try again or email directly.');
    } finally {
      setLoading(false);
    }
  };

  const leftSocials = [
    { icon: <FaGithub />,   color: '#e2e8f0', top: '12%',  left: '8%',  delay: 0 },
    { icon: <FaLinkedin />, color: '#0ea5e9', top: '38%',  left: '3%',  delay: 0.6 },
    { icon: <FaTwitter />,  color: '#38bdf8', top: '62%',  left: '10%', delay: 1.2 },
    { icon: <SiLeetcode />, color: '#f97316', top: '82%',  left: '5%',  delay: 1.8 },
  ];

  const rightSocials = [
    { icon: <FaInstagram />, color: '#ec4899', top: '10%',  right: '6%',  delay: 0.3 },
    { icon: <FaFacebook />,  color: '#3b82f6', top: '35%',  right: '2%',  delay: 0.9 },
    { icon: <FaBriefcase />, color: '#a78bfa', top: '60%',  right: '8%',  delay: 1.5 },
    { icon: <FaRocket />,    color: '#f97316', top: '80%',  right: '4%',  delay: 2.1 },
  ];

  return (
    <div className="min-h-screen bg-[#050505] relative text-white overflow-x-hidden">

      {/* ── Glows ── */}
      <div className="fixed top-0 right-0 w-[400px] h-[400px] bg-orange-600/20 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 w-[350px] h-[350px] bg-orange-600/10 blur-[100px] rounded-full pointer-events-none z-0" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none z-0" />

      {/* ── Floating Left Socials ── */}
      <div className="fixed inset-y-0 left-0 w-28 z-20 pointer-events-none hidden lg:block">
        {leftSocials.map((s, i) => (
          <FloatIcon key={i} icon={s.icon} color={s.color} delay={s.delay}
            style={{ top: s.top, left: s.left }} amplitude={14 + i * 3} duration={2.8 + i * 0.4} />
        ))}
        <div className="absolute left-[52px] top-[5%] bottom-[5%] w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </div>

      {/* ── Floating Right Socials ── */}
      <div className="fixed inset-y-0 right-0 w-28 z-20 pointer-events-none hidden lg:block">
        {rightSocials.map((s, i) => (
          <FloatIcon key={i} icon={s.icon} color={s.color} delay={s.delay}
            style={{ top: s.top, right: s.right }} amplitude={14 + i * 3} duration={2.8 + i * 0.4} />
        ))}
        <div className="absolute right-[52px] top-[5%] bottom-[5%] w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 min-h-screen flex flex-col px-4 lg:px-36 pt-12">
        <Navbar theme="orange"/>

        {/* ── 2 COLUMN GRID ── */}
        <div className="grid grid-cols-1 lg:mt-20 lg:grid-cols-2 gap-10 lg:gap-16 items-start w-full">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            {/* Header */}
            <div>
              <p className="text-orange-400 tracking-[0.3em] uppercase text-xs font-bold mb-4 lg:mt-0 md:mt-0 mt-16">Available for Work</p>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none drop-shadow-2xl">
                Hire{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-orange-500">
                  Me.
                </span>
              </h1>
              <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-white/50 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)] mb-6" />
              <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed">
                Looking for an <span className="text-white font-semibold">AI/ML Engineer</span> or{' '}
                <span className="text-white font-semibold">Full-Stack Developer</span> who ships real products?
                Let's build something meaningful together.
              </p>
            </div>

            {/* Pills */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: <FaBrain size={12} />, label: 'ML / Deep Learning' },
                { icon: <FaCode size={12} />, label: 'MERN Stack' },
                { icon: <FaRocket size={12} />, label: 'AI Agents' },
                { icon: <FaBriefcase size={12} />, label: 'Open to Internship' },
              ].map((pill, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-gray-300 text-xs font-medium hover:border-orange-500/30 hover:text-white transition-all duration-300"
                >
                  <span className="text-orange-400">{pill.icon}</span>
                  {pill.label}
                </motion.div>
              ))}
            </div>

            {/* What I bring */}
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-5 space-y-2 hover:border-orange-500/10 transition-colors duration-500">
              {[
                { icon: <FaBrain size={13} className="text-orange-400" />, title: 'AI & ML Expertise', desc: 'Vision Transformers, Federated Learning, Computer Vision — I build models that work in production.' },
                { icon: <FaCode size={13} className="text-orange-400" />, title: 'Full-Stack Ready', desc: 'MERN Stack end-to-end. From MongoDB schemas to pixel-perfect React UIs.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-0.5">{item.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Closing CTA text */}
            <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 p-5 rounded-2xl">
              <p className="text-gray-300 text-sm leading-relaxed">
                I'm currently <span className="text-white font-semibold">open to opportunities</span> — internships, research collaborations, or full-time roles. If you're building something exciting,{' '}
                <span className="text-orange-400 font-semibold">let's talk.</span>
              </p>
            </div>
          </motion.div>

          {/* ── RIGHT: Email Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full"
          >
          {!sent ? (
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-[2rem] p-2 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-orange-500/20 transition-colors duration-500">

              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none" />

              <div className="relative z-10">
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                    <FaEnvelope size={16} />
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg">Send me a message</h2>
                    <p className="text-gray-500 text-xs">I reply within 24 hours</p>
                  </div>
                  {/* Live dot */}
                  <div className="ml-auto flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                    </span>
                    <span className="text-green-400 text-xs font-medium">Available</span>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-1">
                  <div className="space-y-1.5">
                    <label className="text-gray-400 text-xs font-medium tracking-wider uppercase">Your Name</label>
                    <input
                      type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="Enter Your Name"
                      className="w-full bg-white/[0.03] border border-orange-500/[0.08] rounded-2xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/[0.05] transition-all duration-300 focus:ring-1 focus:ring-orange-500/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-gray-400 text-xs font-medium tracking-wider uppercase">Email Address</label>
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="mail@gmail.com"
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.05] transition-all duration-300 focus:ring-1 focus:ring-orange-500/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 mb-4">
                  <label className="text-gray-400 text-xs font-medium tracking-wider uppercase">Subject</label>
                  <input
                    type="text" name="subject" value={form.subject} onChange={handleChange}
                    placeholder="Internship Opportunity / Project Collaboration"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.05] transition-all duration-300 focus:ring-1 focus:ring-orange-500/50"
                  />
                </div>

                <div className="space-y-1.5 mb-2">
                  <label className="text-gray-400 text-xs font-medium tracking-wider uppercase">Message</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} rows={5}
                    placeholder="Tell me about your project, role, or idea..."
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.05] transition-all duration-300 resize-none focus:ring-1 focus:ring-orange-500/50"
                  />
                </div>

                {/* ✅ Error message */}
                {error && (
                  <p className="text-red-400 text-xs mb-3 px-1">{error}</p>
                )}

                {/* Submit */}
                <motion.button
                  onClick={handleSubmit}
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(249,115,22,0.35)] hover:shadow-[0_0_45px_rgba(249,115,22,0.55)] transition-all duration-300 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={14} />
                      Send Message
                    </>
                  )}
                </motion.button>

                <p className="text-center text-gray-600 text-xs mt-2">
                  Or reach me directly at{' '}
                  <a href="mailto:est.ahmed111@gmail.com" className="text-orange-400 hover:underline">est.ahmed111@gmail.com</a>
                </p>
              </div>
            </div>
          ) : (
            /* ── Success State ── */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white/[0.02] border border-green-500/20 rounded-[2rem] p-10 md:p-14 backdrop-blur-md shadow-2xl text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6 text-green-400"
              >
                <FaCheckCircle size={36} />
              </motion.div>
              <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Thanks for reaching out, <span className="text-white font-semibold">{form.name}</span>!<br />
                I'll get back to you at <span className="text-orange-400">{form.email}</span> within 24 hours.
              </p>
              <motion.button
                onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); setError(''); }}
                whileHover={{ scale: 1.03 }}
                className="px-8 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-white text-sm font-medium hover:border-orange-500/30 transition-all duration-300"
              >
                Send Another
              </motion.button>
            </motion.div>
          )}
          </motion.div>{/* end right col */}

        </div>{/* end grid */}

        {/* ── Bottom Mobile Socials ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex lg:hidden justify-around items-center gap-4 mt-6 mb-6"
        >
          {[
            { icon: <FaGithub />,    color: '#e2e8f0', href: '#' },
            { icon: <FaLinkedin />,  color: '#0ea5e9', href: '#' },
            { icon: <FaTwitter />,   color: '#38bdf8', href: '#' },
            { icon: <FaInstagram />, color: '#ec4899', href: '#' },
            { icon: <FaFacebook />,  color: '#3b82f6', href: '#' },
          ].map((s, i) => (
            <motion.a
              key={i} href={s.href}
              whileHover={{ scale: 1.15, y: -4 }}
              className="w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md transition-all duration-300"
              style={{ background: `${s.color}15`, border: `1px solid ${s.color}35`, color: s.color }}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default HireMePage;