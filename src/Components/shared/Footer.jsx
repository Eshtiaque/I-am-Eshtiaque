import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="w-full py-2 px-4 md:px-10 lg:px-16 border-t border-white/5 text-gray-500 bg-transparent flex flex-col md:flex-row items-center justify-around gap-4 mt-10 relative z-50">
      
      {/* ── Left Side: Copyright Text ── */}
      <div className="text-xs lg:text-sm font-light tracking-wide text-center md:text-left">
        © {new Date().getFullYear()} <span className="text-gray-300 font-semibold">Eshtiaque Ahmed</span>. All rights reserved.
      </div>

      {/* ── Right Side: Social Links ── */}
      <div className="flex items-center gap-5">
        <a 
          href="https://github.com/Eshtiaque" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-white transition-colors"
          aria-label="GitHub"
        >
          <FiGithub className="text-base" />
        </a>
        <a 
          href="https://www.linkedin.com/in/eshtiaque-ahmed/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-blue-400 transition-colors"
          aria-label="LinkedIn"
        >
          <FiLinkedin className="text-base" />
        </a>
        <a 
          href="#" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-blue-300 transition-colors"
          aria-label="Twitter"
        >
          <FiTwitter className="text-base" />
        </a>
      </div>
      
    </footer>
  );
};

export default Footer;