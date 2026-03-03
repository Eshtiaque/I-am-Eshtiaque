import React from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';

const Navbar = ({ theme = 'purple' }) => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  const themeStyles = {
    purple: {
      dot: 'text-purple-500',
      activeText: 'text-purple-400',
      btnBg: 'bg-purple-600/20',
      btnText: 'text-purple-400',
      btnHoverBg: 'hover:bg-purple-600',
    },
    orange: {
      dot: 'text-orange-500',
      activeText: 'text-orange-400',
      btnBg: 'bg-orange-600/20',
      btnText: 'text-orange-400',
      btnHoverBg: 'hover:bg-orange-600',
    },
    indigo: {
      dot: 'text-indigo-500',
      activeText: 'text-indigo-400',
      btnBg: 'bg-indigo-600/20',
      btnText: 'text-indigo-400',
      btnHoverBg: 'hover:bg-indigo-600',
    },
    yellow: {
      dot: 'text-yellow-500',
      activeText: 'text-yellow-400',
      btnBg: 'bg-yellow-600/20',
      btnText: 'text-yellow-400',
      btnHoverBg: 'hover:bg-yellow-600',
    },
    green: {
      dot: 'text-green-500',
      activeText: 'text-green-400',
      btnBg: 'bg-green-600/20',
      btnText: 'text-green-400',
      btnHoverBg: 'hover:bg-green-600',
    },
  };

  const current = themeStyles[theme] || themeStyles.purple;

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 flex items-center px-3 py-1 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
    >
      {/* ========================================================
          Signature Logo Section
      ======================================================== */}
      <div className="flex items-baseline mr-6 border-r border-white/20 pr-6">
       <Link to="/">
        <span 
          style={{ fontFamily: "'Dancing Script', cursive" }} 
          className="text-white text-2xl md:text-3xl font-bold tracking-wider"
        >
          Eshtiaque
        </span>
       </Link>
        <span className={`${current.dot} font-black text-3xl leading-none`}>.</span>
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-6">
        {navLinks.map((link, index) => (
          <li 
            key={index} 
            className={link.name === 'Home' ? 'hidden md:block' : ''}
          >
            <NavLink 
              to={link.path}
              className={({ isActive }) => 
                `text-sm font-medium transition-colors ${
                  isActive ? current.activeText : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Dynamic Hire Me Button */}
      <a 
        href="/Hire" 
        className={`ml-6 px-8  py-1.5 ${current.btnBg} ${current.btnText} ${current.btnHoverBg} hover:text-white transition-colors rounded-full text-xs font-bold`}
      >
        HireMe
      </a>
    </motion.nav>
  );
};

export default Navbar;