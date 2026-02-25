import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
  ];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-6 left-1/2 z-50 flex items-center px-6 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
    >
      <div className="text-white font-bold text-lg tracking-wider mr-6 border-r border-white/20 pr-6">
        EA<span className="text-purple-500">.</span>
      </div>

      <ul className="flex items-center gap-6">
        {navLinks.map((link, index) => (
          <li key={index}>
            <NavLink 
              to={link.path}
              className={({ isActive }) => 
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-purple-400' : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <a 
        href="mailto:est.ahmed111@gmail.com" 
        className="ml-6 px-4 py-1.5 bg-purple-600/20 text-purple-400 hover:bg-purple-600 hover:text-white transition-colors rounded-full text-xs font-bold"
      >
        Hire Me
      </a>
    </motion.nav>
  );
};

export default Navbar;