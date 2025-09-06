import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, ArrowLeft } from 'lucide-react';

import AnimatedSection from '../components/utils/AnimatedSection';
import { services } from '../data/services';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = services.find(s => s.id === id);
  
  if (!service) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Service Not Found</h1>
          <p className="text-dark-grey mb-6">The service you're looking for doesn't exist or has been removed.</p>
          <Link to="/services" className="btn-primary">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Services
          </Link>
        </div>
      </div>
    );
  }
  
  const ServiceIcon = service.icon;

  return (
    <>
      <Helmet>
        <title>{`${service.title} | PeopleSoft Telecoms Solutions`}</title>
        <meta name="description" content={service.description} />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <Link to="/services" className="inline-flex items-center text-primary-blue hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="w-16 h-16 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-6">
                <ServiceIcon className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">{service.title}</h1>
              <p className="text-dark-grey text-lg mb-8">
                {service.fullDescription}
              </p>
              <Link to="/contact" className="btn-primary">
                Request a Consultation
              </Link>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <motion.img 
                src={service.image} 
                alt={service.title} 
                className="rounded-2xl shadow-xl w-full"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Benefits & Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="glass-card p-8 h-full">
                <h2 className="text-2xl font-display font-bold mb-6">Key Benefits</h2>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-primary-blue mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-dark-grey">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-8 h-full">
                <h2 className="text-2xl font-display font-bold mb-6">Features</h2>
                <ul className="space-y-4">
                  {service.features.map((feature, index) => (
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
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Process</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">How It Works</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Our structured approach ensures a smooth implementation and maximum value from your investment.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="glass-card p-6 h-full relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-display font-bold text-xl">
                  1
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Assessment</h3>
                <p className="text-dark-grey">
                  We conduct a thorough assessment of your current environment and requirements to understand your needs.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6 h-full relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-display font-bold text-xl">
                  2
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Design</h3>
                <p className="text-dark-grey">
                  Our experts design a tailored solution that addresses your specific needs and aligns with your business goals.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="glass-card p-6 h-full relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-display font-bold text-xl">
                  3
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Implementation</h3>
                <p className="text-dark-grey">
                  We implement the solution with minimal disruption to your operations, ensuring a smooth transition.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.4}>
              <div className="glass-card p-6 h-full relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-display font-bold text-xl">
                  4
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Optimization</h3>
                <p className="text-dark-grey">
                  We provide ongoing support and optimization to ensure your solution continues to deliver maximum value.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Related Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Explore More</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Related Services</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Discover other services that complement {service.title} to create a comprehensive telecommunications strategy.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services
              .filter(s => s.id !== service.id)
              .slice(0, 3)
              .map((relatedService, index) => {
                const RelatedIcon = relatedService.icon;
                return (
                  <AnimatedSection key={relatedService.id} delay={index * 0.1}>
                    <div className="glass-card p-6 h-full flex flex-col">
                      <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                        <RelatedIcon className="w-7 h-7" />
                      </div>
                      
                      <h3 className="text-xl font-display font-semibold mb-3">{relatedService.title}</h3>
                      
                      <p className="text-dark-grey mb-6 flex-grow">{relatedService.description}</p>
                      
                      <Link 
                        to={`/services/${relatedService.id}`} 
                        className="text-primary-blue font-medium inline-flex items-center group"
                      >
                        Learn More 
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                      </Link>
                    </div>
                  </AnimatedSection>
                );
              })}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-secondary">
              View All Services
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
                Contact our team today to discuss how our {service.title} service can benefit your business.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-white text-primary-blue px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 text-center">
                  Request a Consultation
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

export default ServiceDetail;