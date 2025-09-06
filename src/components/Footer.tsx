import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-grey pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={footerVariants}
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-blue to-accent-blue flex items-center justify-center text-white font-display font-bold text-xl">
                PS
              </div>
              <div className="ml-2">
                <h3 className="text-lg font-display font-bold text-dark-grey">
                  <span className="text-primary-blue">People</span>Soft
                </h3>
                <p className="text-xs font-medium text-dark-grey tracking-wide">
                  TELECOMS SOLUTIONS
                </p>
              </div>
            </div>
            
            <p className="text-dark-grey mb-6">
              We provide innovative ICT and telecommunications solutions to businesses of all sizes, empowering them with cutting-edge technology to stay connected and competitive.
            </p>
            
            <div className="flex space-x-4">
              <motion.a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary-blue transition-colors duration-300 hover:bg-primary-blue hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Facebook size={18} />
              </motion.a>
              
              <motion.a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary-blue transition-colors duration-300 hover:bg-primary-blue hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter size={18} />
              </motion.a>
              
              <motion.a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary-blue transition-colors duration-300 hover:bg-primary-blue hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={18} />
              </motion.a>
              
              <motion.a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary-blue transition-colors duration-300 hover:bg-primary-blue hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram size={18} />
              </motion.a>
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-display font-bold text-dark-grey mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/services" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Services
                </Link>
              </li>
              <li>
                <Link 
                  to="/products" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Products
                </Link>
              </li>
              <li>
                <Link 
                  to="/case-studies" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Case Studies
                </Link>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
          
          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-display font-bold text-dark-grey mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/services/network-infrastructure" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                 Software as a Service
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/network-as-a-service" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  AI-Driven IT Solutions
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/ai-driven-it-solutions" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Network as a Service
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/network-as-a-service" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Network Infrastructure
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/cloud-communications" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Cloud Communications
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/managed-services" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Managed Services
                </Link>
              </li>
              <li>
                <Link 
                  to="/products/unified-communications" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Unified Communications
                </Link>
              </li>
              <li>
                <Link 
                  to="/products/voip-solutions" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  VoIP Solutions
                </Link>
              </li>
              <li>
                <Link 
                  to="/products/security-systems" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300 flex items-center"
                >
                  <ArrowRight size={14} className="mr-2" />
                  Security Systems
                </Link>
              </li>
            </ul>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-display font-bold text-dark-grey mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary-blue mr-3 mt-1 flex-shrink-0" />
                <span className="text-dark-grey">
                Showbe Plaza, Muranga Rd<br />
                Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-primary-blue mr-3 flex-shrink-0" />
                <a 
                  href="tel:+1234567890" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300"
                >
                 +254 721 860 228
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-primary-blue mr-3 flex-shrink-0" />
                <a 
                  href="mailto:info@peoplesoft.com" 
                  className="text-dark-grey hover:text-primary-blue transition-colors duration-300"
                >
                  info@peoplesoft.com
                </a>
              </li>
            </ul>
            
            <div className="mt-6">
              <Link to="/contact" className="btn-primary">
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </motion.div>
        
        <div className="border-t border-gray-300 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-dark-grey text-sm mb-4 md:mb-0">
              &copy; {currentYear} PeopleSoft Telecoms Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy-policy" className="text-dark-grey text-sm hover:text-primary-blue transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-dark-grey text-sm hover:text-primary-blue transition-colors duration-300">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="text-dark-grey text-sm hover:text-primary-blue transition-colors duration-300">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;