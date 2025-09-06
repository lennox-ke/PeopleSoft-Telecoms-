import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  delay?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  title, 
  description, 
  icon, 
  link,
  delay = 0
}) => {
  return (
    <motion.div 
      className="glass-card p-6 h-full flex flex-col"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
        {icon}
      </div>
      
      <h3 className="text-xl font-display font-semibold mb-3">{title}</h3>
      
      <p className="text-dark-grey mb-6 flex-grow">{description}</p>
      
      <Link 
        to={link} 
        className="text-primary-blue font-medium inline-flex items-center group"
      >
        Learn More 
        <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
      </Link>
    </motion.div>
  );
};

export default ServiceCard;