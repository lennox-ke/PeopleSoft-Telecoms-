import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import CaseStudyCard from '../components/CaseStudyCard';
import AnimatedSection from '../components/utils/AnimatedSection';
import { caseStudies } from '../data/caseStudies';

const CaseStudies: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Case Studies | PeopleSoft Telecoms Solutions</title>
        <meta 
          name="description" 
          content="Explore real-world examples of how PeopleSoft Telecoms Solutions has helped businesses transform their telecommunications infrastructure."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Case Studies</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Client Success Stories</h1>
            <p className="text-dark-grey text-lg mb-8">
              Explore how we've helped businesses across various industries transform their telecommunications infrastructure to drive innovation, efficiency, and growth.
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="flex justify-center gap-4 flex-wrap">
              <button className="bg-primary-blue text-white px-5 py-2 rounded-full font-medium transition-all duration-300">
                All Industries
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Financial Services
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Healthcare
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Manufacturing
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Retail
              </button>
              <button className="bg-white text-dark-grey px-5 py-2 rounded-full font-medium hover:bg-secondary-grey transition-all duration-300">
                Education
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Case Studies Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((caseStudy, index) => (
              <AnimatedSection key={caseStudy.id} delay={index * 0.1}>
                <CaseStudyCard 
                  id={caseStudy.id}
                  title={caseStudy.title}
                  client={caseStudy.client}
                  category={caseStudy.category}
                  image={caseStudy.image}
                  summary={caseStudy.summary}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Case Study */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Featured Case Study</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Healthcare Unified Communications Deployment</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              How we unified disparate communication systems across a large healthcare network to improve care coordination and patient outcomes.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Healthcare Unified Communications" 
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <div className="glass-card p-8 h-full">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-block px-3 py-1 bg-primary-blue text-white text-sm font-medium rounded-full">
                    Healthcare
                  </span>
                  <span className="inline-block px-3 py-1 bg-primary-blue/10 text-primary-blue text-sm font-medium rounded-full">
                    Cloud Communications
                  </span>
                </div>
                
                <h3 className="text-2xl font-display font-bold mb-2">MediCare Health</h3>
                <p className="text-dark-grey italic mb-6">
                  "The unified communications solution has transformed how our care teams collaborate. We're seeing faster consultations, more efficient care coordination, and ultimately better patient outcomes."
                </p>
                
                <div className="mb-6">
                  <h4 className="font-display font-semibold mb-3">Challenge:</h4>
                  <p className="text-dark-grey">
                    MediCare Health, a network of 12 hospitals and 35 clinics, was struggling with disparate communication systems that hindered collaboration between healthcare providers. Their fragmented infrastructure created challenges for care coordination and resulted in communication delays affecting patient care.
                  </p>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-display font-semibold mb-3">Results:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      32% reduction in communication-related patient care delays
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      45% improvement in care team collaboration effectiveness
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 rounded-full bg-primary-blue mt-1.5 mr-2 flex-shrink-0" />
                      $2.4M annual savings from consolidated communications systems
                    </li>
                  </ul>
                </div>
                
                <Link to="/case-studies/healthcare-unified-communications" className="btn-primary">
                  Read Full Case Study
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Client Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">What Our Clients Say</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Don't just take our word for it—hear directly from the businesses we've helped transform.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="text-4xl text-primary-blue opacity-20">"</div>
                <blockquote className="text-xl text-dark-grey mb-6">
                  The network transformation delivered by PeopleSoft Telecoms has been a game-changer for our global operations. We've seen remarkable improvements in performance, significant cost savings, and a network that can now support our ambitious digital initiatives.
                </blockquote>
                <div className="flex items-center">
                  <img 
                    src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Sarah Johnson" 
                    className="w-12 h-12 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <h4 className="font-display font-semibold">Sarah Johnson</h4>
                    <p className="text-sm text-dark-grey">CIO, Global Finance Corp</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6">
                <div className="text-4xl text-primary-blue opacity-20">"</div>
                <blockquote className="text-xl text-dark-grey mb-6">
                  The mobile solution has transformed our logistics operations from top to bottom. Our drivers have everything they need at their fingertips, while management has real-time visibility into every aspect of our delivery operations. The efficiency gains and cost savings have been substantial.
                </blockquote>
                <div className="flex items-center">
                  <img 
                    src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Carlos Rodriguez" 
                    className="w-12 h-12 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <h4 className="font-display font-semibold">Carlos Rodriguez</h4>
                    <p className="text-sm text-dark-grey">COO, FastTrack Logistics</p>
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
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to Achieve Similar Results?</h2>
              <p className="text-white/90 text-lg mb-8">
                Contact us today to discuss how we can help transform your telecommunications infrastructure and drive business success.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-white text-primary-blue px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 text-center">
                  Contact Us
                </Link>
                <Link to="/services" className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all duration-300 text-center">
                  Explore Services
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;