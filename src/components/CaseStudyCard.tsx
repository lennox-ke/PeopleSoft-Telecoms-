import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface CaseStudyCardProps {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  summary: string;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ 
  id, 
  title, 
  client, 
  category, 
  image, 
  summary 
}) => {
  return (
    <motion.div 
      className="glass-card overflow-hidden h-full flex flex-col"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-video overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <span className="bg-primary-blue text-xs text-white font-medium py-1 px-3 rounded-full">
            {category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-sm text-dark-grey mb-2">
          Client: <span className="font-medium">{client}</span>
        </span>
        
        <h3 className="text-xl font-display font-semibold mb-3">{title}</h3>
        
        <p className="text-dark-grey mb-6 flex-grow">{summary}</p>
        
        <Link 
          to={`/case-studies/${id}`} 
          className="btn-primary self-start"
        >
          Read Case Study
        </Link>
      </div>
    </motion.div>
  );
};

export default CaseStudyCard;