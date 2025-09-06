import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Share2, Linkedin, Facebook, Twitter, ArrowRight } from 'lucide-react';

import AnimatedSection from '../components/utils/AnimatedSection';
import { blogPosts } from '../data/blogPosts';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);
  
  if (!post) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Article Not Found</h1>
          <p className="text-dark-grey mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <Link to="/blog" className="btn-primary">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Find related posts (same category, but not the current post)
  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{`${post.title} | PeopleSoft Telecoms Solutions`}</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <Link to="/blog" className="inline-flex items-center text-primary-blue hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 bg-primary-blue text-white text-sm font-medium rounded-full mb-4">
                {post.category}
              </span>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">{post.title}</h1>
              
              <div className="flex flex-wrap items-center text-dark-grey mb-8 gap-6">
                <div className="flex items-center">
                  <img 
                    src={post.authorImage} 
                    alt={post.author} 
                    className="w-10 h-10 rounded-full object-cover mr-3" 
                  />
                  <span className="font-medium">{post.author}</span>
                </div>
                
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{post.date}</span>
                </div>
                
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Featured Image Section */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl mb-10">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Content Section */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="prose prose-lg max-w-none">
                <div dangerouslySetInnerHTML={{ __html: post.content }}></div>
              </div>
              
              <div className="mt-10 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="inline-block px-3 py-1 bg-secondary-grey text-dark-grey text-sm font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-dark-grey font-medium">Share:</span>
                    <button className="w-8 h-8 rounded-full bg-[#0077B5] flex items-center justify-center text-white transition-transform hover:scale-110">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-[#1DA1F2] flex items-center justify-center text-white transition-transform hover:scale-110">
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-[#4267B2] flex items-center justify-center text-white transition-transform hover:scale-110">
                      <Facebook className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-primary-blue flex items-center justify-center text-white transition-transform hover:scale-110">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 pt-6 border-t border-gray-200">
                <div className="flex items-center">
                  <img 
                    src={post.authorImage} 
                    alt={post.author} 
                    className="w-16 h-16 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <h3 className="font-display font-semibold">Written by {post.author}</h3>
                    <p className="text-dark-grey">
                      Telecommunications industry expert with over a decade of experience in technology innovation and strategy.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Related Posts Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">More Articles</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Related Articles</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Continue exploring insights and trends in telecommunications.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost, index) => (
              <AnimatedSection key={relatedPost.id} delay={index * 0.1}>
                <motion.div 
                  className="glass-card overflow-hidden h-full flex flex-col"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-blue text-xs text-white font-medium py-1 px-3 rounded-full">
                        {relatedPost.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-display font-semibold mb-3">{relatedPost.title}</h3>
                    
                    <div className="flex items-center text-sm text-dark-grey mb-4">
                      <div className="flex items-center mr-4">
                        <Calendar className="w-4 h-4 mr-1" />
                        {relatedPost.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {relatedPost.readTime}
                      </div>
                    </div>
                    
                    <p className="text-dark-grey mb-4 flex-grow">{relatedPost.excerpt}</p>
                    
                    <Link 
                      to={`/blog/${relatedPost.id}`} 
                      className="text-primary-blue font-medium hover:underline"
                    >
                      Read More
                    </Link>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/blog" className="btn-secondary">
              View All Articles <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <div className="glass-card p-8 bg-gradient-to-r from-primary-blue/5 to-accent-blue/5">
                <div className="text-center">
                  <h2 className="text-3xl font-display font-bold mb-4">Subscribe to Our Newsletter</h2>
                  <p className="text-dark-grey mb-6">
                    Stay updated with the latest insights, trends, and news in telecommunications delivered directly to your inbox.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                    <input 
                      type="email" 
                      placeholder="Your email address" 
                      className="flex-grow px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all duration-300"
                    />
                    <button className="btn-primary flex-shrink-0">
                      Subscribe
                    </button>
                  </div>
                  
                  <p className="text-sm text-dark-grey mt-4">
                    We respect your privacy. Unsubscribe at any time.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-blue to-accent-blue text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to Transform Your Telecommunications?</h2>
              <p className="text-white/90 text-lg mb-8">
                Contact our team today to discuss how our solutions can help your business connect, communicate, and compete more effectively.
              </p>
              <Link to="/contact" className="bg-white text-primary-blue px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 inline-block">
                Get Started
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPost;