import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import ProductCard from '../components/ProductCard';
import AnimatedSection from '../components/utils/AnimatedSection';
import { products } from '../data/products';

const Products: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Products | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="Explore our range of innovative telecommunications products designed to enhance connectivity, security, and collaboration for modern businesses."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Our Products</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Innovative Telecommunications Products</h1>
            <p className="text-dark-grey text-lg mb-8">
              Discover our comprehensive range of telecommunications products designed to enhance connectivity, security, and collaboration for businesses of all sizes.
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="flex justify-center gap-4 flex-wrap">
              <button className="bg-primary-blue text-white px-5 py-2 rounded-full font-medium transition-all duration-300">
                All Products
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Communications
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Voice
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Security
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Hardware
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <AnimatedSection key={product.id} delay={index * 0.1}>
                <ProductCard 
                  id={product.id}
                  title={product.title}
                  description={product.description}
                  image={product.image}
                  features={product.features.slice(0, 4)}
                  price={product.price}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Product */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Featured Product</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">UniComm Pro</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Our flagship unified communications platform that brings together voice, video, messaging, and collaboration tools in a single, intuitive interface.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="UniComm Pro" 
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <div className="glass-card p-8 h-full">
                <h3 className="text-2xl font-display font-bold mb-2">UniComm Pro</h3>
                <p className="text-primary-blue font-medium mb-4">From $29/user/month</p>
                <p className="text-dark-grey mb-6">
                  UniComm Pro is our flagship unified communications platform that brings together voice, video, messaging, and collaboration tools in a single, intuitive interface. Designed for modern workplaces, it enables seamless communication across devices and locations, enhancing productivity and teamwork.
                </p>
                
                <div className="mb-6">
                  <h4 className="font-display font-semibold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      Integrated voice, video, and messaging
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      Team collaboration workspaces
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      File sharing and co-editing
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      Mobile and desktop applications
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      Calendar and scheduling integration
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      End-to-end encryption
                    </li>
                  </ul>
                </div>
                
                <Link to="/products/unified-communications" className="btn-primary block md:inline-block text-center">
                  View Details
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Why Choose Our Products</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Our telecommunications products are designed with your business needs in mind, delivering tangible benefits that impact your operations and bottom line.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-2xl font-display font-bold">01</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Enterprise-Grade Performance</h3>
                <p className="text-dark-grey">
                  Our products are built to meet the demanding requirements of enterprise environments, ensuring reliability and performance at scale.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-2xl font-display font-bold">02</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Seamless Integration</h3>
                <p className="text-dark-grey">
                  Our products integrate seamlessly with your existing systems and with each other, creating a cohesive telecommunications ecosystem.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-2xl font-display font-bold">03</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Advanced Security</h3>
                <p className="text-dark-grey">
                  Security is built into every product we offer, protecting your communications and data from threats and unauthorized access.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.4}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-2xl font-display font-bold">04</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">User-Friendly Design</h3>
                <p className="text-dark-grey">
                  We prioritize user experience in our product design, making advanced telecommunications capabilities accessible to all users.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.5}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-2xl font-display font-bold">05</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Continuous Innovation</h3>
                <p className="text-dark-grey">
                  Our products evolve with regular updates and new features, ensuring you always have access to the latest telecommunications capabilities.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.6}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-2xl font-display font-bold">06</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Comprehensive Support</h3>
                <p className="text-dark-grey">
                  Our products come with expert support, ensuring you get the most value from your telecommunications investment.
                </p>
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
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to Transform Your Communications?</h2>
              <p className="text-white/90 text-lg mb-8">
                Contact us today to discuss how our products can meet your specific telecommunications needs.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-white text-primary-blue px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 text-center">
                  Request a Demo
                </Link>
                <Link to="/services" className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all duration-300 text-center">
                  View Services
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;