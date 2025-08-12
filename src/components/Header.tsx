import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const headerVariants = {
    initial: {
      backgroundColor: 'rgba(0, 123, 255, 0)',
      boxShadow: '0 0 0 rgba(0, 0, 0, 0)'
    },
    scrolled: {
      backgroundColor: 'rgba(0, 123, 255, 0.95)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.07,
        delayChildren: 0.2
      }
    }
  };

  const menuItemVariants = {
    closed: { opacity: 0, y: -10 },
    open: { opacity: 1, y: 0 }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${scrolled ? 'text-white' : 'text-white'}`}
      initial="initial"
      animate={scrolled ? 'scrolled' : 'initial'}
      variants={headerVariants}
    >
      <div className="container mx-auto flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="font-bold text-xl md:text-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            SyncBridge
          </motion.div>
        </motion.div>

        {/* Desktop Menu */}
        <motion.nav className="hidden md:flex items-center space-x-8">
          {['Tableau de bord', 'Intégrations', 'Documentation', 'Support'].map((item, index) => (
            <motion.a
              key={index}
              href="#"
              className="text-white hover:text-cyan-300 font-medium transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            className="bg-white text-blue-600 px-5 py-2 rounded-lg font-medium transition-all"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)' 
            }}
            whileTap={{ scale: 0.95 }}
          >
            Connexion
          </motion.button>
        </motion.nav>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            className="absolute top-16 right-4 w-48 bg-white rounded-lg shadow-lg py-2 px-3 md:hidden"
            initial="closed"
            animate="open"
            variants={menuVariants}
          >
            {['Tableau de bord', 'Intégrations', 'Documentation', 'Support'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="block py-2 text-blue-600 hover:text-blue-800 font-medium"
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg font-medium"
              variants={menuItemVariants}
              whileHover={{ scale: 1.03 }}
            >
              Connexion
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
