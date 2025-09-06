import { Network, Cloud, Settings, Shield, Smartphone, Laptop } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
  fullDescription: string;
  benefits: string[];
  features: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: 'software-as-a-service',
    title: 'Software as a Service (SaaS)',
    description: 'Enterprise-grade applications delivered through the cloud, optimized for East African businesses.',
    icon: Cloud,
    fullDescription: 'Our Software as a Service solutions provide East African businesses with immediate access to enterprise-grade applications without the burden of complex infrastructure management. We deliver secure, scalable, and locally-optimized cloud-based software that transforms business operations—from comprehensive enterprise resource planning to specialized industry applications—all maintained, updated, and supported by our expert team. Our SaaS offerings enable companies of all sizes to leverage powerful business tools with flexible subscription models tailored to regional market conditions and connectivity environments.',
    benefits: [
      'Immediate access to enterprise applications',
      'No infrastructure management burden',
      'Automatic updates and maintenance',
      'Flexible subscription models',
      'Local market optimization'
    ],
    features: [
      'Enterprise Resource Planning (ERP)',
      'Customer Relationship Management (CRM)',
      'Business Intelligence Tools',
      'Industry-Specific Applications',
      'Integrated Security Features',
      'Local Data Centers'
    ],
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'ai-driven-it-solutions',
    title: 'AI-Driven IT Solutions',
    description: 'End-to-end intelligent solutions platform development and deployment regionally focused.',
    icon: Settings,
    fullDescription: 'Our cutting-edge AI-driven IT solutions harness the power of artificial intelligence to transform how East African businesses operate and compete. We deliver intelligent systems that automate complex processes, extract actionable insights from data, and enable predictive decision-making across operations. From AI-powered cybersecurity that adapts to evolving threats to smart analytics platforms that optimize business performance, our solutions are customized for local market conditions while incorporating global best practices. We make advanced AI technology accessible, practical, and impactful for organizations throughout East Africa, regardless of their size or technical maturity.',
    benefits: [
      'Intelligent automation workflows',
      'Predictive insights generation',
      'Automated deployment pipelines',
      'Personalized user experiences',
      'Adaptive model optimization'
    ],
    features: [
      'Development Environments',
      'Deployment Tools',
      'Database Management',
      'API Management',
      'Security Features',
      'Monitoring Tools'
    ],
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'network-as-a-service',
    title: 'Network as a Service (NaaS)',
    description: 'Cloud-based networking optimized for East African connectivity requirements.',
    icon: Network,
    fullDescription: 'Our Network as a Service (NaaS) is a cloud-based model that revolutionizes how East African organizations build, manage, and scale their connectivity infrastructure. By transforming traditional capital-intensive networking into a flexible, consumption-based service, we enable businesses to deploy enterprise-grade networks without significant hardware investments or specialized expertise. Our NaaS platform delivers secure, high-performance connectivity solutions—including SD-WAN, virtual private networks, and managed Wi-Fi—all optimized for regional bandwidth conditions and regulatory requirements. Clients benefit from continuous network monitoring, automatic updates, predictive maintenance, and expert support, allowing them to focus on their core business while enjoying reliable, scalable connectivity that grows with their needs.',
    benefits: [
      'Reduced capital expenditure',
      'Flexible scaling options',
      'Optimized regional connectivity',
      'Continuous monitoring',
      'Expert support'
    ],
    features: [
      'SD-WAN Solutions',
      'Virtual Private Networks',
      'Managed Wi-Fi',
      'Network Security',
      'Performance Monitoring',
      'Bandwidth Optimization'
    ],
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'noc-as-a-sevice',
    title: 'Network Operations Center (NOC) as a Service',
    description: 'East Africa premier cloud network operations ensuring seamless connectivity.',
    icon: Network,
    fullDescription: 'NOC as a Service (NaaS), or Network Operations Center as a Service, is a managed service where a vendor handles the monitoring, management, and maintenance of a companys network infrastructure on behalf of the client. This allows businesses to outsource the operational complexities of a NOC without the overhead of building and staffing their own.',
    benefits: [
      'Reduced capital expenditure',
      'Flexible scaling options',
      'Optimized regional connectivity',
      'Continuous monitoring',
      'Expert support'
    ],
    features: [
      'SD-WAN Solutions',
      'Virtual Private Networks',
      'Managed Wi-Fi',
      'Network Security',
      'Performance Monitoring',
      'Bandwidth Optimization'
    ],
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'network-infrastructure',
    title: 'Network Infrastructure',
    description: 'Build robust and scalable network foundations with our cutting-edge infrastructure solutions designed for modern businesses.',
    icon: Network,
    fullDescription: 'Our Network Infrastructure solutions provide the foundation for reliable, high-performance connectivity across your organization. We design, implement, and maintain secure networks that support your business operations and growth objectives.',
    benefits: [
      'Increased network reliability and uptime',
      'Enhanced performance for bandwidth-intensive applications',
      'Scalable architecture that grows with your business',
      'Reduced operational costs through efficient design',
      'Comprehensive security integration'
    ],
    features: [
      'High-performance routing and switching',
      'Wireless networking solutions',
      'Software-defined networking (SDN)',
      'Network monitoring and optimization',
      'Network security integration',
      'Campus and branch connectivity'
    ],
    image: 'https://images.pexels.com/photos/356043/pexels-photo-356043.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'cloud-communications',
    title: 'Cloud Communications',
    description: 'Transform your communications with cloud-based solutions that improve collaboration and reduce costs.',
    icon: Cloud,
    fullDescription: 'Our Cloud Communications solutions move your communication systems to the cloud, providing flexibility, scalability, and reduced costs. We offer integrated voice, video, messaging, and collaboration tools accessible from anywhere.',
    benefits: [
      'Reduced capital expenditure on hardware',
      'Simplified management and maintenance',
      'Enhanced collaboration across teams',
      'Flexibility to work from anywhere',
      'Automatic updates and feature improvements'
    ],
    features: [
      'Cloud-based phone systems',
      'Video conferencing and virtual meetings',
      'Team collaboration platforms',
      'Unified messaging solutions',
      'Contact center capabilities',
      'API integration with business applications'
    ],
    image: 'https://images.pexels.com/photos/1476321/pexels-photo-1476321.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'managed-services',
    title: 'Managed Services',
    description: 'Let us handle the day-to-day operations of your telecommunications infrastructure so you can focus on your core business.',
    icon: Settings,
    fullDescription: 'Our Managed Services provide comprehensive monitoring, management, and maintenance of your telecommunications infrastructure. We take care of everything from routine maintenance to complex troubleshooting, ensuring optimal performance and availability.',
    benefits: [
      'Proactive monitoring and issue prevention',
      'Reduced IT overhead and operational costs',
      'Access to specialized expertise',
      'Improved system reliability and performance',
      'Predictable monthly expenses'
    ],
    features: [
      '24/7 network monitoring and management',
      'Proactive maintenance and updates',
      'Security monitoring and threat management',
      'Help desk and technical support',
      'Performance optimization',
      'Regular reporting and insights'
    ],
    image: 'https://images.pexels.com/photos/6804581/pexels-photo-6804581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'security-solutions',
    title: 'Security Solutions',
    description: 'Protect your communications and data with comprehensive security solutions designed for modern threats.',
    icon: Shield,
    fullDescription: 'Our Security Solutions protect your communications infrastructure from evolving cyber threats. We provide comprehensive security services that safeguard your data, applications, and networks from unauthorized access and attacks.',
    benefits: [
      'Enhanced protection against cyber threats',
      'Compliance with regulatory requirements',
      'Reduced risk of data breaches',
      'Early detection of security incidents',
      'Rapid response to emerging threats'
    ],
    features: [
      'Network security architecture',
      'Endpoint protection',
      'Threat detection and response',
      'Firewall management',
      'VPN and secure access',
      'Security assessment and testing'
    ],
    image: 'https://images.pexels.com/photos/5380661/pexels-photo-5380661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'mobile-solutions',
    title: 'Mobile Solutions',
    description: 'Empower your mobile workforce with secure, reliable, and integrated mobile communication solutions.',
    icon: Smartphone,
    fullDescription: 'Our Mobile Solutions enhance your workforce mobility with integrated communication and collaboration tools. We provide secure access to business applications and data from any location, enabling seamless productivity for remote and mobile employees.',
    benefits: [
      'Increased employee productivity',
      'Flexible work arrangements',
      'Improved customer responsiveness',
      'Unified communications across devices',
      'Secure access to business resources'
    ],
    features: [
      'Mobile device management',
      'Secure mobile applications',
      'Mobile VPN solutions',
      'Mobile voice and video integration',
      'Location-based services',
      'Mobile workforce analytics'
    ],
    image: 'https://images.pexels.com/photos/3401403/pexels-photo-3401403.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'business-continuity',
    title: 'Business Continuity',
    description: 'Ensure uninterrupted operations with our comprehensive business continuity and disaster recovery solutions.',
    icon: Laptop,
    fullDescription: 'Our Business Continuity solutions ensure your communication systems remain operational during disruptions. We design and implement redundant systems, backup solutions, and disaster recovery plans that minimize downtime and maintain business operations.',
    benefits: [
      'Minimized downtime during outages',
      'Protection against data loss',
      'Rapid recovery from disruptions',
      'Compliance with business continuity requirements',
      'Peace of mind for critical communications'
    ],
    features: [
      'Redundant network architecture',
      'Cloud backup solutions',
      'Disaster recovery planning',
      'Automatic failover systems',
      'Regular backup testing',
      'Emergency response procedures'
    ],
    image: 'https://images.pexels.com/photos/5473337/pexels-photo-5473337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
];