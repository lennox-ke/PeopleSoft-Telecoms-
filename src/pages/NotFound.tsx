import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="The page you're looking for doesn't exist or has been moved."
        />
      </Helmet>

      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-9xl font-display font-bold text-primary-blue mb-4">404</h1>
              <h2 className="text-3xl font-display font-bold mb-6">Page Not Found</h2>
              <p className="text-dark-grey text-lg mb-10">
                The page you're looking for doesn't exist or has been moved. Let's get you back on track.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/" className="btn-primary">
                  <Home className="w-5 h-5 mr-2" /> Go Home
                </Link>
                <button onClick={() => window.history.back()} className="btn-secondary">
                  <ArrowLeft className="w-5 h-5 mr-2" /> Go Back
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;