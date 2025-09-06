import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  position: string;
  company: string;
  image: string;
  delay?: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  position,
  company,
  image,
  delay = 0
}) => {
  return (
    <motion.div 
      className="glass-card p-6 h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay }}
    >
      <Quote className="w-10 h-10 text-primary-blue opacity-20 mb-4" />
      
      <blockquote className="text-lg text-dark-grey mb-6">
        "{quote}"
      </blockquote>
      
      <div className="flex items-center">
        <img 
          src={image} 
          alt={author}
          className="w-12 h-12 rounded-full object-cover mr-4" 
        />
        
        <div>
          <h4 className="font-display font-semibold">{author}</h4>
          <p className="text-sm text-dark-grey">
            {position}, {company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;