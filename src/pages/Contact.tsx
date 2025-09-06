import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

import ContactForm from '../components/ContactForm';
import AnimatedSection from '../components/utils/AnimatedSection';

const Contact: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="Get in touch with PeopleSoft Telecoms Solutions to discuss your ICT and telecommunications needs. We're here to help you connect, communicate, and compete."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Get in Touch</h1>
            <p className="text-dark-grey text-lg mb-8">
              Have questions about our products and services? Ready to start your ICT and telecommunications transformation? Contact us today, and our team of experts will be happy to assist you.
            </p>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Contact Information & Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="glass-card overflow-hidden h-full">
                <div className="aspect-video w-full">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8419414775117!2d36.83165577525751!3d-1.2675908987203388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f16dc9f2039cb%3A0x970dde5d44f9d97d!2sShowbe%20Plaza%20-%20Block%20C!5e0!3m2!1sen!2ske!4v1747165413169!5m2!1sen!2ske" 
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="PeopleSoft Location"
                  ></iframe>
                </div>
                
                <div className="p-8">
                  <h2 className="text-2xl font-display font-bold mb-6">Contact Information</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue mr-4 flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold mb-1">Our Location</h3>
                        <p className="text-dark-grey">
                         Showbe Plaza, Muranga Rd<br />
                          Nairobi, Kenya
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue mr-4 flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold mb-1">Phone</h3>
                        <p className="text-dark-grey">
                          <a href="tel:+1234567890" className="hover:text-primary-blue transition-colors">
                            +254 721 860 228
                          </a>
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue mr-4 flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold mb-1">Email</h3>
                        <p className="text-dark-grey">
                          <a href="mailto:info@peoplesoft.com" className="hover:text-primary-blue transition-colors">
                            info@peoplesoft.com
                          </a>
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue mr-4 flex-shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold mb-1">Business Hours</h3>
                        <p className="text-dark-grey">
                          Monday - Friday: 9:00 AM - 6:00 PM<br />
                          Saturday - Sunday: Closed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">FAQs</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Frequently Asked Questions</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Find answers to the most common questions about our products, services, and company.
            </p>
          </AnimatedSection>
          
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <AnimatedSection delay={0.1}>
                <motion.div 
                  className="glass-card overflow-hidden"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="w-full p-6 text-left bg-white">
                    <h3 className="text-xl font-display font-semibold">What industries do you serve?</h3>
                  </button>
                  <div className="p-6 pt-0">
                    <p className="text-dark-grey">
                      We serve a wide range of industries including financial services, healthcare, retail, manufacturing, education, and professional services. Our telecommunications solutions are tailored to meet the specific needs of each industry.
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
              
              <AnimatedSection delay={0.2}>
                <motion.div 
                  className="glass-card overflow-hidden"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="w-full p-6 text-left bg-white">
                    <h3 className="text-xl font-display font-semibold">How long does implementation typically take?</h3>
                  </button>
                  <div className="p-6 pt-0">
                    <p className="text-dark-grey">
                      Implementation timelines vary based on the scope and complexity of the solution. Simple deployments may take as little as a few weeks, while more comprehensive transformations might span several months. We work closely with you to establish a realistic timeline and minimize disruption to your operations.
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
              
              <AnimatedSection delay={0.3}>
                <motion.div 
                  className="glass-card overflow-hidden"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="w-full p-6 text-left bg-white">
                    <h3 className="text-xl font-display font-semibold">What support do you provide after implementation?</h3>
                  </button>
                  <div className="p-6 pt-0">
                    <p className="text-dark-grey">
                      We offer comprehensive support options including 24/7 technical support, regular maintenance, optimization services, and training for your team. Our goal is to ensure you continue to get maximum value from your telecommunications solution over time.
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
              
              <AnimatedSection delay={0.4}>
                <motion.div 
                  className="glass-card overflow-hidden"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="w-full p-6 text-left bg-white">
                    <h3 className="text-xl font-display font-semibold">Can your solutions integrate with our existing systems?</h3>
                  </button>
                  <div className="p-6 pt-0">
                    <p className="text-dark-grey">
                      Yes, our solutions are designed to integrate with a wide range of existing systems and applications. We have experience with CRM systems, ERP platforms, collaboration tools, and many other business applications. During our consultation process, we'll assess your current environment and recommend the best integration approach.
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
              
              <AnimatedSection delay={0.5}>
                <motion.div 
                  className="glass-card overflow-hidden"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="w-full p-6 text-left bg-white">
                    <h3 className="text-xl font-display font-semibold">How do you ensure security and compliance?</h3>
                  </button>
                  <div className="p-6 pt-0">
                    <p className="text-dark-grey">
                      Security is built into every aspect of our solutions. We implement industry-standard encryption, access controls, and security protocols. Our solutions are designed to help you meet regulatory requirements such as GDPR, HIPAA, PCI DSS, and others. We also conduct regular security audits and updates to address evolving threats.
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
      
      {/* Locations Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Locations</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Our Global Presence</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              With offices and support teams around the world, we provide consistent service and support wherever you do business.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <motion.div 
                className="glass-card p-6 h-full"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-display font-semibold mb-3">North America</h3>
                <p className="text-dark-grey mb-1 font-medium">San Francisco (HQ)</p>
                <p className="text-dark-grey mb-4">123 Tech Avenue, Suite 400<br />San Francisco, CA 94107</p>
                
                <p className="text-dark-grey mb-1 font-medium">New York</p>
                <p className="text-dark-grey mb-4">45 Business Plaza, 15th Floor<br />New York, NY 10001</p>
                
                <p className="text-dark-grey mb-1 font-medium">Toronto</p>
                <p className="text-dark-grey">200 Innovation Drive<br />Toronto, ON M5V 1J2</p>
              </motion.div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <motion.div 
                className="glass-card p-6 h-full"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-display font-semibold mb-3">Europe</h3>
                <p className="text-dark-grey mb-1 font-medium">London</p>
                <p className="text-dark-grey mb-4">78 Technology Way<br />London, EC1V 9BW</p>
                
                <p className="text-dark-grey mb-1 font-medium">Berlin</p>
                <p className="text-dark-grey mb-4">35 Digital Strasse<br />Berlin, 10115</p>
                
                <p className="text-dark-grey mb-1 font-medium">Paris</p>
                <p className="text-dark-grey">15 Rue de l'Innovation<br />Paris, 75009</p>
              </motion.div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <motion.div 
                className="glass-card p-6 h-full"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-display font-semibold mb-3">Asia Pacific</h3>
                <p className="text-dark-grey mb-1 font-medium">Singapore</p>
                <p className="text-dark-grey mb-4">50 Telecom Road<br />Singapore, 159463</p>
                
                <p className="text-dark-grey mb-1 font-medium">Sydney</p>
                <p className="text-dark-grey mb-4">120 Tech Park<br />Sydney, NSW 2000</p>
                
                <p className="text-dark-grey mb-1 font-medium">Tokyo</p>
                <p className="text-dark-grey">8-1 Innovation Building<br />Tokyo, 160-0022</p>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;