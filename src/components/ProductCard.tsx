import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  price?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  id, 
  title, 
  description, 
  image, 
  features,
  price
}) => {
  return (
    <motion.div 
      className="glass-card overflow-hidden h-full flex flex-col"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-video overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        {price && (
          <div className="absolute top-4 right-4 bg-primary-blue text-white text-sm font-medium py-1 px-3 rounded-full">
            {price}
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-display font-semibold mb-3">{title}</h3>
        
        <p className="text-dark-grey mb-4">{description}</p>
        
        <ul className="mb-6 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start mb-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        <Link 
          to={`/products/${id}`} 
          className="btn-primary self-start"
        >
          View Details <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;