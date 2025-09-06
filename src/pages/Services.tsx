import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import ServiceCard from '../components/ServiceCard';
import AnimatedSection from '../components/utils/AnimatedSection';
import { services } from '../data/services';

const Services: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Services | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="Explore our comprehensive range of telecommunications services designed to help businesses connect, communicate, and compete in the digital economy."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Transformative ICT And Telecoms Solutions</h1>
            <p className="text-dark-grey text-lg mb-8">
              We offer a comprehensive range of telecommunications services designed to help businesses of all sizes connect, communicate, and compete more effectively in today's digital economy.
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {services.map((service, index) => (
                <ServiceCard 
                  key={service.id}
                  title={service.title}
                  description={service.description}
                  icon={<service.icon className="w-7 h-7" />}
                  link={`/services/${service.id}`}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Our Process</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">How We Deliver</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Our structured approach ensures that we deliver solutions that meet your specific needs and drive real business results.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="glass-card p-6 h-full relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-display font-bold text-xl">
                  1
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Consultation</h3>
                <p className="text-dark-grey">
                  We begin with a thorough consultation to understand your business objectives, challenges, and requirements.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6 h-full relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-display font-bold text-xl">
                  2
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Solution Design</h3>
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
                <h3 className="text-xl font-display font-semibold mb-3 mt-6">Ongoing Support</h3>
                <p className="text-dark-grey">
                  We provide continuous support and optimization to ensure your solution delivers maximum value over time.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Featured Service */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Featured Service</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-6">Cloud Communications</h2>
              <p className="text-dark-grey text-lg mb-6">
                Our Cloud Communications solutions transform how your business connects internally and with customers. By moving your communication systems to the cloud, you gain flexibility, scalability, and cost efficiency while enhancing collaboration and productivity.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary-blue/20 flex items-center justify-center text-primary-blue mr-3 mt-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <p className="text-dark-grey">Unified voice, video, and messaging platforms</p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary-blue/20 flex items-center justify-center text-primary-blue mr-3 mt-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <p className="text-dark-grey">Seamless integration with business applications</p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary-blue/20 flex items-center justify-center text-primary-blue mr-3 mt-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <p className="text-dark-grey">Mobile-first design for the modern workforce</p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary-blue/20 flex items-center justify-center text-primary-blue mr-3 mt-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <p className="text-dark-grey">Advanced security and compliance features</p>
                </div>
              </div>
              
              <Link to="/services/cloud-communications" className="btn-primary">
                Learn More
              </Link>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <img 
                src="https://images.pexels.com/photos/1476321/pexels-photo-1476321.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Cloud Communications" 
                className="rounded-2xl shadow-xl w-full"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Why Choose Our Services</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Our telecommunications solutions deliver tangible benefits that impact your business operations, customer experience, and bottom line.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="glass-card p-6 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                  <span className="text-2xl font-display font-bold">01</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Enhanced Productivity</h3>
                <p className="text-dark-grey">
                  Our solutions streamline communications and collaboration, enabling your team to work more efficiently and effectively.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                  <span className="text-2xl font-display font-bold">02</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Cost Efficiency</h3>
                <p className="text-dark-grey">
                  By optimizing your telecommunications infrastructure, we help you reduce operational costs while improving performance.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="glass-card p-6 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                  <span className="text-2xl font-display font-bold">03</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Scalability</h3>
                <p className="text-dark-grey">
                  Our solutions grow with your business, easily adapting to your changing needs without major infrastructure changes.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.4}>
              <div className="glass-card p-6 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                  <span className="text-2xl font-display font-bold">04</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Reliability</h3>
                <p className="text-dark-grey">
                  We design for reliability with redundancy and resilience built in, ensuring your communications stay up and running.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.5}>
              <div className="glass-card p-6 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                  <span className="text-2xl font-display font-bold">05</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Security</h3>
                <p className="text-dark-grey">
                  Our comprehensive security measures protect your communications and data from threats and unauthorized access.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.6}>
              <div className="glass-card p-6 h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                  <span className="text-2xl font-display font-bold">06</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Innovation</h3>
                <p className="text-dark-grey">
                  We keep you at the forefront of telecommunications technology, helping you leverage new capabilities as they emerge.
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
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to Transform Your Telecommunications?</h2>
              <p className="text-white/90 text-lg mb-8">
                Contact us today for a consultation and discover how our solutions can address your specific business needs.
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

export default Services;