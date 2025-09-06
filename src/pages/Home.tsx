import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Network, Cloud, Settings, Smartphone, ArrowRight, Users, BarChart } from 'lucide-react';

import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import AnimatedSection from '../components/utils/AnimatedSection';
import { services } from '../data/services';

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>PeopleSoft Telecoms Solutions - Advanced Telecommunications for Business</title>
        <meta 
          name="description" 
          content="PeopleSoft Telecoms Solutions provides cutting-edge telecommunications infrastructure and services to help businesses connect seamlessly in an increasingly digital world."
        />
      </Helmet>

      {/* Hero Section */}
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">The Future of Telecommunications</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              We provide innovative telecommunications solutions that help businesses connect, collaborate, and compete in the digital economy.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Network className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Advanced Infrastructure</h3>
                <p className="text-dark-grey">
                  Our cutting-edge network infrastructure provides unparalleled reliability, security, and performance for your business operations.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Cloud className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Cloud Integration</h3>
                <p className="text-dark-grey">
                  Seamlessly connect your on-premises systems with cloud applications for enhanced collaboration and flexibility.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Smartphone className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Mobility Solutions</h3>
                <p className="text-dark-grey">
                  Empower your mobile workforce with secure, reliable communications and access to critical business applications from anywhere.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.4}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Settings className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Managed Services</h3>
                <p className="text-dark-grey">
                  Comprehensive management and support for your telecommunications infrastructure, allowing you to focus on your core business.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.5}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Expert Consultation</h3>
                <p className="text-dark-grey">
                  Our team of experienced consultants works with you to design and implement telecommunications solutions tailored to your business needs.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.6}>
              <div className="glass-card p-6 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <BarChart className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Analytics & Insights</h3>
                <p className="text-dark-grey">
                  Gain valuable insights from your telecommunications data to optimize operations and improve customer experiences.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Comprehensive ICT Solutions
            </h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
            Discover our range of ICT and telecommunications services designed to meet the evolving needs of modern businesses.

            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service, index) => (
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
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex">
              View All Services <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection className="text-center" delay={0.1}>
              <div className="glass-card p-6">
                <h3 className="text-4xl md:text-5xl font-display font-bold text-primary-blue mb-2">99.9%</h3>
                <p className="text-dark-grey font-medium">Reliability</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection className="text-center" delay={0.2}>
              <div className="glass-card p-6">
                <h3 className="text-4xl md:text-5xl font-display font-bold text-primary-blue mb-2">500+</h3>
                <p className="text-dark-grey font-medium">Clients Worldwide</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection className="text-center" delay={0.3}>
              <div className="glass-card p-6">
                <h3 className="text-4xl md:text-5xl font-display font-bold text-primary-blue mb-2">99.9%</h3>
                <p className="text-dark-grey font-medium">Uptime Guarantee</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection className="text-center" delay={0.4}>
              <div className="glass-card p-6">
                <h3 className="text-4xl md:text-5xl font-display font-bold text-primary-blue mb-2">24/7</h3>
                <p className="text-dark-grey font-medium">Support Available</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-blue to-accent-blue text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to Transform Your Digital Experience?</h2>
              <p className="text-white/90 text-lg mb-8">
                Contact us today to learn how our solutions can help your business communicate more effectively, reduce costs, and gain a competitive edge.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="bg-white text-primary-blue px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 text-center">
                  Contact Us
                </Link>
                <Link to="/services" className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all duration-300 text-center">
                  Explore Services
                </Link>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <img 
                src="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Modern telecommunications" 
                className="rounded-2xl shadow-xl w-full"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;