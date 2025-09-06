import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Quote, Building, MapPin, Tag, ArrowRight } from 'lucide-react';

import AnimatedSection from '../components/utils/AnimatedSection';
import { caseStudies } from '../data/caseStudies';

const CaseStudyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const caseStudy = caseStudies.find(c => c.id === id);
  
  if (!caseStudy) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Case Study Not Found</h1>
          <p className="text-dark-grey mb-6">The case study you're looking for doesn't exist or has been removed.</p>
          <Link to="/case-studies" className="btn-primary">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${caseStudy.title} | PeopleSoft Telecoms Solutions`}</title>
        <meta name="description" content={caseStudy.summary} />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <Link to="/case-studies" className="inline-flex items-center text-primary-blue hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Case Studies
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-block px-3 py-1 bg-primary-blue text-white text-sm font-medium rounded-full">
                  {caseStudy.industry}
                </span>
                <span className="inline-block px-3 py-1 bg-primary-blue/10 text-primary-blue text-sm font-medium rounded-full">
                  {caseStudy.category}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{caseStudy.title}</h1>
              
              <div className="flex items-center text-dark-grey mb-2">
                <Building className="w-4 h-4 mr-2" />
                <span className="font-medium">{caseStudy.client}</span>
              </div>
              
              <div className="flex items-center text-dark-grey mb-6">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{caseStudy.location}</span>
              </div>
              
              <p className="text-dark-grey text-lg mb-8">
                {caseStudy.summary}
              </p>
            </AnimatedSection>
            
            <AnimatedSection direction="right">
              <motion.div 
                className="overflow-hidden rounded-2xl shadow-xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <img 
                  src={caseStudy.image} 
                  alt={caseStudy.title} 
                  className="w-full h-auto"
                />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Challenge & Solution Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="glass-card p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-xl font-display font-bold">01</span>
                </div>
                <h2 className="text-2xl font-display font-bold mb-4">The Challenge</h2>
                <p className="text-dark-grey">{caseStudy.challenge}</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-8 h-full">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <span className="text-xl font-display font-bold">02</span>
                </div>
                <h2 className="text-2xl font-display font-bold mb-4">Our Solution</h2>
                <p className="text-dark-grey">{caseStudy.solution}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Results Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Results</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">The Impact</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Tangible results and measurable improvements achieved through our solution.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudy.results.map((result, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="glass-card p-6 h-full">
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-primary-blue mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-dark-grey font-medium">{result}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="glass-card p-8">
                <Quote className="w-16 h-16 text-primary-blue opacity-20 mb-4" />
                <blockquote className="text-2xl text-dark-grey font-display font-medium italic mb-6">
                  "{caseStudy.quote.text}"
                </blockquote>
                <div className="flex items-center">
                  <div>
                    <h4 className="font-display font-semibold">{caseStudy.quote.author}</h4>
                    <p className="text-dark-grey">{caseStudy.quote.position}, {caseStudy.client}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Related Solutions Section */}
      <section className="py-20 bg-secondary-grey">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-blue font-medium text-sm uppercase tracking-wider">Explore More</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Related Solutions</h2>
            <p className="text-dark-grey max-w-3xl mx-auto">
              Discover the services and products that made this success story possible.
            </p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection>
              <div className="glass-card p-6 h-full flex flex-col">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Tag className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-display font-semibold mb-3">{caseStudy.category}</h3>
                
                <p className="text-dark-grey mb-6 flex-grow">
                  Our {caseStudy.category} solutions help businesses transform their operations through advanced telecommunications capabilities.
                </p>
                
                <Link 
                  to={`/services/${caseStudy.category.toLowerCase().replace(' ', '-')}`} 
                  className="text-primary-blue font-medium inline-flex items-center group"
                >
                  Learn More 
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.1}>
              <div className="glass-card p-6 h-full flex flex-col">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <Building className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-display font-semibold mb-3">{caseStudy.industry} Solutions</h3>
                
                <p className="text-dark-grey mb-6 flex-grow">
                  Our specialized solutions for the {caseStudy.industry} industry address unique challenges and requirements.
                </p>
                
                <Link 
                  to={`/industries/${caseStudy.industry.toLowerCase().replace(' ', '-')}`} 
                  className="text-primary-blue font-medium inline-flex items-center group"
                >
                  Learn More 
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="glass-card p-6 h-full flex flex-col">
                <div className="w-14 h-14 rounded-lg bg-primary-blue bg-opacity-10 flex items-center justify-center text-primary-blue mb-4">
                  <MapPin className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-display font-semibold mb-3">Similar Case Studies</h3>
                
                <p className="text-dark-grey mb-6 flex-grow">
                  Explore other success stories similar to this {caseStudy.industry} case study.
                </p>
                
                <Link 
                  to="/case-studies" 
                  className="text-primary-blue font-medium inline-flex items-center group"
                >
                  View Case Studies 
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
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
                Contact our team today to discuss how we can help your {caseStudy.industry} business transform its telecommunications infrastructure.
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

export default CaseStudyDetail;