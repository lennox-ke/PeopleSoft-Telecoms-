import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';

import BlogCard from '../components/BlogCard';
import AnimatedSection from '../components/utils/AnimatedSection';
import { blogPosts } from '../data/blogPosts';

const Blog: React.FC = () => {
  // Find featured post (first post)
  const featuredPost = blogPosts[0];
  // Rest of the posts
  const regularPosts = blogPosts.slice(1);

  return (
    <>
      <Helmet>
        <title>Blog | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="Stay up-to-date with the latest trends, insights, and news in the telecommunications industry from PeopleSoft Telecoms Solutions."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Our Blog</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Telecom Insights & Trends</h1>
            <p className="text-dark-grey text-lg mb-8">
              Stay informed with the latest insights, trends, and best practices in telecommunications technology and strategy.
            </p>
            
            <div className="relative max-w-xl mx-auto">
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full px-5 py-3 pr-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all duration-300"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-blue">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="flex justify-center gap-4 flex-wrap mt-8">
              <button className="bg-primary-blue text-white px-5 py-2 rounded-full font-medium transition-all duration-300">
                All Topics
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Technology Trends
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Networking
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Security
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Innovation
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Cloud Communications
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Featured Post Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-12">
            <h2 className="text-3xl font-display font-bold mb-8">Featured Article</h2>
            <BlogCard 
              id={featuredPost.id}
              title={featuredPost.title}
              excerpt={featuredPost.excerpt}
              image={featuredPost.image}
              author={featuredPost.author}
              date={featuredPost.date}
              readTime={featuredPost.readTime}
              category={featuredPost.category}
              featured={true}
            />
          </AnimatedSection>
        </div>
      </section>
      
      {/* Latest Posts Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-12">
            <h2 className="text-3xl font-display font-bold mb-8">Latest Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, index) => (
                <BlogCard 
                  key={post.id}
                  id={post.id}
                  title={post.title}
                  excerpt={post.excerpt}
                  image={post.image}
                  author={post.author}
                  date={post.date}
                  readTime={post.readTime}
                  category={post.category}
                />
              ))}
            </div>
          </AnimatedSection>
          
          <div className="text-center mt-12">
            <button className="btn-secondary">
              Load More Articles <ArrowRight className="w-4 h-4 ml-2" />
            </button>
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

export default Blog;