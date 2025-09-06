import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  featured?: boolean;
}

const BlogCard: React.FC<BlogCardProps> = ({ 
  id, 
  title, 
  excerpt, 
  image, 
  author, 
  date, 
  readTime, 
  category,
  featured = false
}) => {
  return (
    <motion.div 
      className={`glass-card overflow-hidden h-full flex flex-col ${
        featured ? 'lg:flex-row' : ''
      }`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`overflow-hidden relative ${
        featured ? 'lg:w-1/2 aspect-auto' : 'aspect-video'
      }`}>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary-blue text-xs text-white font-medium py-1 px-3 rounded-full">
            {category}
          </span>
        </div>
      </div>
      
      <div className={`p-6 flex flex-col flex-grow ${
        featured ? 'lg:w-1/2' : ''
      }`}>
        <h3 className={`font-display font-semibold mb-3 ${
          featured ? 'text-2xl' : 'text-xl'
        }`}>
          {title}
        </h3>
        
        <div className="flex items-center text-sm text-dark-grey mb-4">
          <div className="flex items-center mr-4">
            <Calendar className="w-4 h-4 mr-1" />
            {date}
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {readTime}
          </div>
        </div>
        
        <p className="text-dark-grey mb-4 flex-grow">{excerpt}</p>
        
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-dark-grey">
            By <span className="font-medium">{author}</span>
          </span>
          
          <Link 
            to={`/blog/${id}`} 
            className="text-primary-blue font-medium hover:underline"
          >
            Read More
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;