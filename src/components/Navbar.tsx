import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [prevScrollY, setPrevScrollY] = useState(0);
  const location = useLocation();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      
      if (scrollPosition > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      
      if (isOpen && Math.abs(scrollPosition - prevScrollY) > 10) {
        setIsOpen(false);
      }
      
      setPrevScrollY(scrollPosition);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen, prevScrollY]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const toggleDropdown = (dropdown: string) => {
    if (activeDropdown === dropdown) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdown);
    }
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  const dropdownVariants = {
    hidden: { 
      opacity: 0,
      y: 10,
      transition: {
        duration: 0.2
      }
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: "100%" },
    open: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-lg shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <img 
                src="/logo.png" 
                alt="PeopleSoft Logo"
                className="w-16 h-16 object-contain rounded-lg"
              />
              <div className="ml-2">
                <h1 className="text-lg md:text-xl font-display font-bold text-dark-grey">
                  <span className="text-primary-blue">People</span>Soft
                </h1>
                <p className="text-[10px] md:text-xs font-medium text-dark-grey tracking-wide">
                  TELECOMS SOLUTIONS
                </p>
              </div>
            </motion.div>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            <motion.ul className="flex space-x-8" variants={navVariants}>
              <motion.li variants={itemVariants}>
                <NavLink to="/" className={({isActive}) => isActive ? "navbar-link active-link" : "navbar-link"}>
                  Home
                </NavLink>
              </motion.li>
              
              <motion.li variants={itemVariants}>
                <NavLink to="/about" className={({isActive}) => isActive ? "navbar-link active-link" : "navbar-link"}>
                  About
                </NavLink>
              </motion.li>
              
              <motion.li 
                className="relative group"
                variants={itemVariants}
                onMouseEnter={() => setActiveDropdown('services')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <NavLink 
                  to="/services" 
                  className={({isActive}) => 
                    `navbar-link flex items-center gap-1 ${isActive ? 'active-link' : ''}`
                  }
                >
                  Services <ChevronDown className="w-4 h-4" />
                </NavLink>
                
                <AnimatePresence>
                  {activeDropdown === 'services' && (
                    <motion.div 
                      className="absolute top-full left-0 mt-2 w-64 glass-card p-4 z-50"
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <div className="py-1">
                        <Link to="/services/network-infrastructure" className="block py-2 px-3 hover:bg-secondary-grey rounded-md transition-colors duration-200">
                          Network Infrastructure
                        </Link>
                        <Link to="/services/cloud-communications" className="block py-2 px-3 hover:bg-secondary-grey rounded-md transition-colors duration-200">
                          Cloud Communications
                        </Link>
                        <Link to="/services/managed-services" className="block py-2 px-3 hover:bg-secondary-grey rounded-md transition-colors duration-200">
                          Managed Services
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
              
              <motion.li 
                className="relative group" 
                variants={itemVariants}
                onMouseEnter={() => setActiveDropdown('products')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <NavLink 
                  to="/products" 
                  className={({isActive}) => 
                    `navbar-link flex items-center gap-1 ${isActive ? 'active-link' : ''}`
                  }
                >
                  Products <ChevronDown className="w-4 h-4" />
                </NavLink>
                
                <AnimatePresence>
                  {activeDropdown === 'products' && (
                    <motion.div 
                      className="absolute top-full left-0 mt-2 w-64 glass-card p-4 z-50"
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <div className="py-1">
                        <Link to="/products/unified-communications" className="block py-2 px-3 hover:bg-secondary-grey rounded-md transition-colors duration-200">
                          Unified Communications
                        </Link>
                        <Link to="/products/voip-solutions" className="block py-2 px-3 hover:bg-secondary-grey rounded-md transition-colors duration-200">
                          VoIP Solutions
                        </Link>
                        <Link to="/products/security-systems" className="block py-2 px-3 hover:bg-secondary-grey rounded-md transition-colors duration-200">
                          Security Systems
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
              
              <motion.li variants={itemVariants}>
                <NavLink to="/case-studies" className={({isActive}) => isActive ? "navbar-link active-link" : "navbar-link"}>
                  Case Studies
                </NavLink>
              </motion.li>
              
              <motion.li variants={itemVariants}>
                <NavLink to="/blog" className={({isActive}) => isActive ? "navbar-link active-link" : "navbar-link"}>
                  Blog
                </NavLink>
              </motion.li>
              
              <motion.li variants={itemVariants}>
                <NavLink to="/contact" className={({isActive}) => isActive ? "navbar-link active-link" : "navbar-link"}>
                  Contact
                </NavLink>
              </motion.li>
            </motion.ul>
            
            <motion.div variants={itemVariants}>
              <Link to="/contact" className="btn-primary">
                Get Started
              </Link>
            </motion.div>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary-blue p-2 rounded-md focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              className="fixed top-0 left-0 w-full h-full bg-black/50 z-40" 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              ref={mobileMenuRef}
              className="lg:hidden fixed top-0 right-0 h-screen w-4/5 bg-white shadow-xl z-50 pt-20 px-6 overflow-y-auto"
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileMenuVariants}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 text-primary-blue p-2 rounded-md focus:outline-none"
              >
                <X size={24} />
              </button>
              
              <ul className="space-y-6">
                <li>
                  <NavLink 
                    to="/" 
                    className={({isActive}) => 
                      `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    Home
                  </NavLink>
                </li>
                
                <li>
                  <NavLink 
                    to="/about" 
                    className={({isActive}) => 
                      `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </NavLink>
                </li>
                
                <li>
                  <div className="flex items-center justify-between">
                    <NavLink 
                      to="/services" 
                      className={({isActive}) => 
                        `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      Services
                    </NavLink>
                    <button 
                      className="p-1"
                      onClick={() => toggleDropdown('mobileServices')}
                    >
                      <ChevronDown 
                        className={`w-5 h-5 text-dark-grey transition-transform duration-200 ${
                          activeDropdown === 'mobileServices' ? 'rotate-180' : ''
                        }`} 
                      />
                    </button>
                  </div>
                  
                  <AnimatePresence>
                    {activeDropdown === 'mobileServices' && (
                      <motion.div 
                        className="mt-2 pl-4 border-l-2 border-primary-blue space-y-2"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Link 
                          to="/services/network-infrastructure" 
                          className="block py-2 text-dark-grey hover:text-primary-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          Network Infrastructure
                        </Link>
                        <Link 
                          to="/services/cloud-communications" 
                          className="block py-2 text-dark-grey hover:text-primary-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          Cloud Communications
                        </Link>
                        <Link 
                          to="/services/managed-services" 
                          className="block py-2 text-dark-grey hover:text-primary-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          Managed Services
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
                
                <li>
                  <div className="flex items-center justify-between">
                    <NavLink 
                      to="/products" 
                      className={({isActive}) => 
                        `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      Products
                    </NavLink>
                    <button 
                      className="p-1"
                      onClick={() => toggleDropdown('mobileProducts')}
                    >
                      <ChevronDown 
                        className={`w-5 h-5 text-dark-grey transition-transform duration-200 ${
                          activeDropdown === 'mobileProducts' ? 'rotate-180' : ''
                        }`} 
                      />
                    </button>
                  </div>
                  
                  <AnimatePresence>
                    {activeDropdown === 'mobileProducts' && (
                      <motion.div 
                        className="mt-2 pl-4 border-l-2 border-primary-blue space-y-2"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Link 
                          to="/products/unified-communications" 
                          className="block py-2 text-dark-grey hover:text-primary-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          Unified Communications
                        </Link>
                        <Link 
                          to="/products/voip-solutions" 
                          className="block py-2 text-dark-grey hover:text-primary-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          VoIP Solutions
                        </Link>
                        <Link 
                          to="/products/security-systems" 
                          className="block py-2 text-dark-grey hover:text-primary-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          Security Systems
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
                
                <li>
                  <NavLink 
                    to="/case-studies" 
                    className={({isActive}) => 
                      `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    Case Studies
                  </NavLink>
                </li>
                
                <li>
                  <NavLink 
                    to="/blog" 
                    className={({isActive}) => 
                      `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    Blog
                  </NavLink>
                </li>
                
                <li>
                  <NavLink 
                    to="/contact" 
                    className={({isActive}) => 
                      `block text-lg font-medium ${isActive ? 'text-primary-blue' : 'text-dark-grey'}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>
              
              <div className="mt-8">
                <Link 
                  to="/contact" 
                  className="btn-primary w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;