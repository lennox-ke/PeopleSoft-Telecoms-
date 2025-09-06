import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Lightbulb, Globe, ShieldCheck, Users, Headphones } from 'lucide-react';

import AnimatedSection from '../components/utils/AnimatedSection';

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About Us | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="Learn about PeopleSoft Telecoms Solutions, our mission, vision, and the team behind our innovative telecommunications solutions."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">About Us</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">We're Revolutionizing Telecommunications</h1>
              <p className="text-dark-grey text-lg mb-6">
                PeopleSoft Telecoms Solutions is a leading provider of innovative telecommunications solutions for businesses of all sizes. We combine cutting-edge technology, industry expertise, and exceptional service to help our clients communicate more effectively, reduce costs, and gain a competitive edge.
              </p>
              <p className="text-dark-grey text-lg mb-8">
                Our team of experienced professionals is passionate about helping businesses harness the power of modern telecommunications to achieve their goals. We're committed to delivering solutions that are reliable, secure, and scalable, with a focus on long-term partnership and success.
              </p>
              <Link to="/contact" className="btn-primary">
                Get in Touch
              </Link>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="PeopleSoft Telecoms team" 
                className="rounded-2xl shadow-xl w-full"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <AnimatedSection className="glass-card p-8">
              <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                <Lightbulb className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-4">Our Mission</h2>
              <p className="text-dark-grey">
                To empower businesses with innovative telecommunications solutions that enhance connectivity, collaboration, and competitiveness in an increasingly digital world. We're committed to delivering reliability, security, and exceptional service while driving technological advancement in our industry.
              </p>
            </AnimatedSection>
            
            <AnimatedSection className="glass-card p-8" delay={0.2}>
              <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                <Globe className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-4">Our Vision</h2>
              <p className="text-dark-grey">
                To be the global leader in business telecommunications, recognized for our innovation, expertise, and commitment to client success. We envision a world where businesses of all sizes have access to enterprise-grade communications technology that enables them to connect, collaborate, and compete effectively on a global scale.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">What Drives Us</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Our core values guide everything we do, from how we develop our solutions to how we interact with our clients and each other.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedSection className="glass-card p-6 text-center" delay={0.3}>
              <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">Commitment</h3>
              <p className="text-dark-grey">
              We consistently strive to exceed expectations and build enduring, mutually beneficial relationships.
              </p>
            </AnimatedSection>
            <AnimatedSection className="glass-card p-6 text-center" delay={0.1}>
              <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">Excellence</h3>
              <p className="text-dark-grey">
                We strive for excellence in everything we do, from the solutions we develop to the service we provide.
              </p>
            </AnimatedSection>
            
            <AnimatedSection className="glass-card p-6 text-center" delay={0.2}>
              <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">Integrity</h3>
              <p className="text-dark-grey">
                We operate with transparency, honesty, and ethical standards in all our business relationships.
              </p>
            </AnimatedSection>
            
            <AnimatedSection className="glass-card p-6 text-center" delay={0.3}>
              <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4 mx-auto">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">Partnership</h3>
              <p className="text-dark-grey">
                We build lasting partnerships with our clients, understanding their needs and delivering tailored solutions.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <img 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Team collaboration" 
                className="rounded-2xl shadow-xl w-full"
              />
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-6">Our Approach Makes the Difference</h2>
              
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mr-4">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-2">Cutting-edge Technology</h3>
                    <p className="text-dark-grey">
                      We stay at the forefront of telecommunications innovation, bringing the latest technologies to our clients.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mr-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-2">Experienced Team</h3>
                    <p className="text-dark-grey">
                      Our team brings decades of combined experience in telecommunications, IT, and business strategy.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mr-4">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-2">Exceptional Support</h3>
                    <p className="text-dark-grey">
                      We're committed to your success, with responsive support and ongoing consultation to ensure optimal results.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mr-4">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-2">Global Reach</h3>
                    <p className="text-dark-grey">
                      With operations across multiple continents, we provide consistent service and support worldwide.
                    </p>
                  </div>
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
                Contact us today to learn how our solutions can help your business connect, communicate, and compete more effectively.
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

export default About;