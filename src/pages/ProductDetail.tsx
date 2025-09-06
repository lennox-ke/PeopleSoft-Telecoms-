import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';

import AnimatedSection from '../components/utils/AnimatedSection';
import { products } from '../data/products';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Product Not Found</h1>
          <p className="text-dark-grey mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/products" className="btn-primary">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${product.title} | PeopleSoft Telecoms Solutions`}</title>
        <meta name="description" content={product.description} />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <Link to="/products" className="inline-flex items-center text-primary-blue hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 bg-primary-blue/10 text-primary-blue text-sm font-medium rounded-full mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">{product.title}</h1>
              <p className="text-primary-blue font-medium text-lg mb-6">{product.price}</p>
              
              <p className="text-dark-grey text-lg mb-8">
                {product.fullDescription}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary">
                  Request a Demo
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Get Pricing
                </Link>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <motion.div 
                className="overflow-hidden rounded-2xl shadow-xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-auto"
                />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Features & Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="glass-card p-8 h-full">
                <h2 className="text-2xl font-display font-bold mb-6">Features</h2>
                <ul className="space-y-4">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-6 h-6 rounded-full bg-primary-blue flex items-center justify-center text-white mr-3 flex-shrink-0 mt-0.5">
                        <span className="text-sm font-medium">{index + 1}</span>
                      </div>
                      <span className="text-dark-grey">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-8 h-full">
                <h2 className="text-2xl font-display font-bold mb-6">Benefits</h2>
                <ul className="space-y-4">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-primary-blue mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-dark-grey">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Specifications Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Details</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Technical Specifications</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Detailed specifications for the {product.title} product.
            </p>
          </AnimatedSection>
          
          <AnimatedSection>
            <div className="glass-card overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                {Object.entries(product.specifications).map(([key, value], index) => (
                  <div key={index} className="space-y-1">
                    <h3 className="text-primary-blue font-medium">{key}</h3>
                    <p className="text-dark-grey">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Related Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Explore More</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Related Products</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Discover other products that complement {product.title} for a comprehensive telecommunications solution.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 3)
              .map((relatedProduct, index) => (
                <AnimatedSection key={relatedProduct.id} delay={index * 0.1}>
                  <motion.div 
                    className="glass-card overflow-hidden h-full flex flex-col"
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="aspect-video overflow-hidden relative">
                      <img 
                        src={relatedProduct.image} 
                        alt={relatedProduct.title} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-primary-blue text-white text-sm font-medium py-1 px-3 rounded-full">
                        {relatedProduct.price}
                      </div>
                    </div>
                    
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-display font-semibold mb-3">{relatedProduct.title}</h3>
                      
                      <p className="text-dark-grey mb-4">{relatedProduct.description}</p>
                      
                      <Link 
                        to={`/products/${relatedProduct.id}`} 
                        className="text-primary-blue font-medium mt-auto inline-flex items-center group"
                      >
                        View Details 
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/products" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-blue to-accent-blue text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-white/90 text-lg mb-8">
                Contact our team today to schedule a demo of {product.title} and discover how it can benefit your business.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-white text-primary-blue px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 text-center">
                  Request a Demo
                </Link>
                <Link to="/case-studies" className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all duration-300 text-center">
                  View Case Studies
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;