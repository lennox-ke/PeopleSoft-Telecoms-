import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

const HeroSection: React.FC = () => {
  const backgroundImages = [
    "https://images.unsplash.com/photo-1533664488202-6af66d26c44a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVsZWNvbW11bmljYXRpb258ZW58MHx8MHx8fDA%3D",
    "https://msftstories.thesourcemediaassets.com/2021/04/serverroom01.jpg",
    "https://thrivenextgen.com/wp-content/uploads/AdobeStock_162765779_45-scaled.webp",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1551739440-5dd934d3a94a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  ];

  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative pt-16 md:pt-20">
      {/* Background Image Carousel */}
      {backgroundImages.map((image, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
          transition={{ duration: 1.5 }}
          style={{
            backgroundImage: `url('${image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        </motion.div>
      ))}

      <div className="container mx-auto px-4 flex items-center justify-center relative z-10 mt-6 md:mt-0">
        {/* Glassmorphic card */}
        <motion.div
          className="glasscard max-w-full md:max-w-4xl lg:max-w-4xl w-full mx-auto py-8 md:py-11 lg:py-12 px-5 md:px-8 shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {/* Text Content */}
          <div className="text-center space-y-4 md:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20 mb-3 md:mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-blue animate-pulse"></span>
                <span className="text-white font-display text-sm tracking-wide">
                  Next-Gen ICT Solutions
                </span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <h1 className="text-xl md:text-2xl lg:text-5xl font-display font-bold mb-3 md:mb-5 leading-tight text-white">
              The Future of&nbsp; 
                <span className="block gradient-text"> Technology</span>
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="flex justify-center"
            >
              <p className="text-white/90 text-xs md:text-lg mb-4 md:mb-6 max-w-xs md:max-w-md">
              We provide innovative ICT and Telecom solutions that help businesses connect, collaborate, and compete in the global digital driven economies.
              </p>
            </motion.div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-3 justify-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
            >
              <Link 
                to="/contact" 
                className="btn-primary group relative overflow-hidden inline-flex items-center justify-center text-sm md:text-sm px-4 py-2 md:px-5 md:py-2.5"
              >
                <span className="relative z-10 flex items-center">
                  Get Started <ArrowRight className="w-5 h-5 md:w-4 md:h-4 ml-1.5 md:ml-2 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark to-accent-blue transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              </Link>
              
              <Link 
                to="/contact" 
                className="btn-secondary group inline-flex items-center justify-center bg-white/10 text-white border-white/20 hover:bg-white hover:text-primary-blue transition-all duration-300 text-xs md:text-sm px-4 py-2 md:px-5 md:py-2.5"
              >
                <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 md:mr-2 transition-transform group-hover:rotate-12" /> Contact Sales
              </Link>
            </motion.div>
            
            <motion.div
              className="mt-6 md:mt-10 flex flex-wrap gap-4 md:gap-5 items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.7 }}
            >
              <p className="text-white/90 text-xs font-medium">Trusted by industry leaders:</p>
              <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
                <motion.img 
                  src="https://tem-co.com/wp-content/uploads/2023/03/cropped-Yellow-Modern-Gear-Logo-3-150x64.png" 
                  alt="Company Logo" 
                  className="h-5 md:h-6 opacity-60 hover:opacity-100 transition-opacity brightness-0 invert"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                />
                <motion.img 
                  src="https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Company Logo" 
                  className="h-5 md:h-6 opacity-60 hover:opacity-100 transition-opacity brightness-0 invert"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                />
                <motion.img 
                  src="https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Company Logo" 
                  className="h-5 md:h-6 opacity-60 hover:opacity-100 transition-opacity brightness-0 invert"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Wave overlay */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-auto h-auto">
            <path fill="#F0F4F8" fillOpacity="0" d="M0,224L48,218.7C96,213,192,203,288,202.7C384,203,480,213,576,229.3C672,245,768,267,864,266.7C960,267,1056,245,1152,224C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;