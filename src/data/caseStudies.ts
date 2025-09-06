export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  location: string;
  category: string;
  image: string;
  challenge: string;
  solution: string;
  results: string[];
  quote: {
    text: string;
    author: string;
    position: string;
  };
  summary: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'global-finance-network-transformation',
    title: 'Global Network Transformation for Financial Services Leader',
    client: 'Global Finance Corp',
    industry: 'Financial Services',
    location: 'New York, USA',
    category: 'Network Infrastructure',
    image: 'https://images.pexels.com/photos/936722/pexels-photo-936722.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    challenge: 'Global Finance Corp was struggling with an aging network infrastructure that couldn\'t support their digital transformation initiatives. With over 200 branches worldwide, they faced inconsistent performance, security vulnerabilities, and high maintenance costs. Their legacy systems couldn\'t efficiently support cloud applications, causing productivity issues for their 15,000 employees.',
    solution: 'We designed and implemented a comprehensive network transformation, deploying a software-defined wide area network (SD-WAN) across all locations. This included upgrading core infrastructure, implementing advanced security controls, and optimizing routing for cloud applications. The solution provided centralized management, intelligent traffic optimization, and enhanced security features.',
    results: [
      '68% improvement in application performance',
      '42% reduction in global network costs',
      '99.99% network uptime achieved across all locations',
      'Enhanced security posture with real-time threat protection',
      'Seamless support for cloud migration initiatives',
      'Simplified network management with central control'
    ],
    quote: {
      text: 'The network transformation delivered by PeopleSoft Telecoms has been a game-changer for our global operations. We\'ve seen remarkable improvements in performance, significant cost savings, and a network that can now support our ambitious digital initiatives.',
      author: 'Sarah Johnson',
      position: 'CIO, Global Finance Corp'
    },
    summary: 'How we transformed a global financial institution\'s aging network infrastructure into a modern, secure, and efficient platform for digital business.'
  },
  {
    id: 'healthcare-unified-communications',
    title: 'Unified Communications Deployment for Healthcare Network',
    client: 'MediCare Health',
    industry: 'Healthcare',
    location: 'Chicago, USA',
    category: 'Cloud Communications',
    image: 'https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    challenge: 'MediCare Health, a network of 12 hospitals and 35 clinics, was struggling with disparate communication systems that hindered collaboration between healthcare providers. Their fragmented infrastructure included multiple phone systems, separate video conferencing tools, and inconsistent messaging platforms. This created challenges for care coordination, increased IT management burden, and resulted in communication delays affecting patient care.',
    solution: 'We implemented our UniComm Pro platform across the entire healthcare network, unifying voice, video, messaging, and collaboration tools. The solution included specialized healthcare integrations, secure messaging compliant with HIPAA regulations, and custom workflows for clinical teams. We also provided comprehensive training and change management support to ensure successful adoption.',
    results: [
      '32% reduction in communication-related patient care delays',
      '45% improvement in care team collaboration effectiveness',
      '$2.4M annual savings from consolidated communications systems',
      'Simplified IT management with a unified platform',
      'Enhanced secure messaging for sensitive patient information',
      'Improved work-life balance for healthcare providers with mobile capabilities'
    ],
    quote: {
      text: 'The unified communications solution has transformed how our care teams collaborate. We\'re seeing faster consultations, more efficient care coordination, and ultimately better patient outcomes. The mobile capabilities have been particularly valuable for our physicians.',
      author: 'Dr. Robert Chen',
      position: 'Chief Medical Information Officer, MediCare Health'
    },
    summary: 'How we unified disparate communication systems across a large healthcare network to improve care coordination and patient outcomes.'
  },
  {
    id: 'manufacturing-iot-connectivity',
    title: 'Smart Factory IoT Network Implementation',
    client: 'TechManufacturing Inc',
    industry: 'Manufacturing',
    location: 'Detroit, USA',
    category: 'IoT Connectivity',
    image: 'https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    challenge: 'TechManufacturing Inc needed to modernize their production facilities by implementing IoT sensors and automated systems across their factory floor. Their existing network couldn\'t support the density of connected devices, real-time data requirements, or security needs of an IoT-enabled smart factory. Production inefficiencies and quality control issues were costing them millions annually.',
    solution: 'We designed and deployed a dedicated IoT network infrastructure optimized for industrial environments. This included high-density Wi-Fi, edge computing nodes, and a secure gateway architecture. The solution incorporated network segmentation for security, prioritization for critical traffic, and redundancy for reliability. We also implemented a monitoring system that provided visibility into both network and IoT device performance.',
    results: [
      '27% increase in overall production efficiency',
      '43% reduction in quality control issues through real-time monitoring',
      '62% faster detection and resolution of manufacturing issues',
      'Enhanced security with isolated IoT network segments',
      'Real-time visibility into production metrics',
      'Platform for ongoing automation and AI initiatives'
    ],
    quote: {
      text: 'The IoT network has transformed our manufacturing operations. We now have real-time insights into every aspect of production, allowing us to identify and address issues before they impact quality or efficiency. The ROI has exceeded our expectations.',
      author: 'Michael Torres',
      position: 'VP of Operations, TechManufacturing Inc'
    },
    summary: 'How we enabled smart factory capabilities through a purpose-built IoT network infrastructure, driving significant improvements in manufacturing efficiency and quality.'
  },
  {
    id: 'retail-sd-wan-deployment',
    title: 'SD-WAN Implementation for Retail Chain',
    client: 'ShopSmart Retail',
    industry: 'Retail',
    location: 'Multiple locations, USA',
    category: 'Network Infrastructure',
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    challenge: 'ShopSmart Retail, with over 350 stores nationwide, was facing network reliability issues affecting their point-of-sale systems, inventory management, and customer experience applications. Their traditional MPLS network was costly and inflexible, while store openings required lengthy lead times for connectivity. During peak shopping seasons, their network struggled to maintain performance, directly impacting sales.',
    solution: 'We implemented a comprehensive SD-WAN solution across all store locations, replacing their legacy MPLS network. The solution included dual broadband connections at each site, LTE backup, centralized management, and application-aware routing. We also integrated cloud security services and optimized the network for their critical retail applications.',
    results: [
      '53% reduction in monthly connectivity costs',
      '99.99% uptime across all retail locations',
      '76% faster deployment for new store locations',
      'Enhanced application performance during peak sales periods',
      'Improved visibility and centralized management',
      'Seamless failover capabilities preventing sales disruptions'
    ],
    quote: {
      text: 'The SD-WAN implementation has been transformative for our retail operations. Not only have we dramatically reduced costs, but our network reliability has never been better. The ability to open new stores quickly with instant connectivity gives us a significant competitive advantage.',
      author: 'Jennifer Reynolds',
      position: 'Director of IT Infrastructure, ShopSmart Retail'
    },
    summary: 'How we replaced a costly and inflexible MPLS network with SD-WAN technology, improving reliability while significantly reducing costs for a major retail chain.'
  },
  {
    id: 'education-digital-classroom',
    title: 'Digital Classroom Transformation for University',
    client: 'Metropolitan University',
    industry: 'Education',
    location: 'Boston, USA',
    category: 'Collaboration',
    image: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    challenge: 'Metropolitan University needed to transform their traditional classrooms into interactive digital learning environments to support hybrid education models. Their existing infrastructure couldn\'t support high-density Wi-Fi, collaborative tools, or remote learning capabilities. The technical limitations were impacting student engagement and learning outcomes, while putting them at a disadvantage against other institutions.',
    solution: 'We designed and implemented a comprehensive digital classroom solution across 120 learning spaces. This included high-density Wi-Fi, interactive display technology, integrated video conferencing, wireless content sharing, and lecture capture capabilities. The solution was integrated with their learning management system and designed for intuitive use by faculty with varying technical skills.',
    results: [
      '42% increase in student engagement metrics',
      '38% improvement in course satisfaction scores',
      'Successful implementation of hybrid learning models',
      'Enhanced collaboration between in-person and remote students',
      'Simplified technology experience for faculty',
      'Platform for innovative teaching methodologies'
    ],
    quote: {
      text: 'The digital classroom initiative has revolutionized how we teach and how our students learn. The technology fades into the background, allowing natural collaboration whether students are in the room or joining remotely. It\'s changed our entire approach to education.',
      author: 'Dr. Emily Richardson',
      position: 'Dean of Academic Technology, Metropolitan University'
    },
    summary: 'How we transformed traditional classrooms into technology-enabled learning environments that support engaging hybrid education experiences.'
  },
  {
    id: 'logistics-mobile-workforce',
    title: 'Mobile Workforce Solution for Logistics Company',
    client: 'FastTrack Logistics',
    industry: 'Logistics & Transportation',
    location: 'Multiple locations, USA',
    category: 'Mobile Solutions',
    image: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    challenge: 'FastTrack Logistics needed to empower their mobile workforce of 2,000+ drivers and field personnel with secure, reliable communications and real-time access to critical information. Their existing systems were fragmented, with limited connectivity, poor user experience, and manual processes for delivery confirmation and route management. These inefficiencies were affecting customer satisfaction and operational costs.',
    solution: 'We implemented a comprehensive mobile workforce solution that integrated voice, data, and specialized logistics applications. The solution included ruggedized mobile devices, secure connectivity with prioritized traffic, a custom mobile application for logistics workflows, GPS integration, and real-time synchronization with their central systems. We also provided a management platform for device provisioning and support.',
    results: [
      '28% increase in deliveries per driver per day',
      '64% reduction in paper-based processes',
      '$3.2M annual savings in operational costs',
      'Real-time visibility into delivery status for customers',
      'Enhanced driver satisfaction and retention',
      'Improved data accuracy for business operations'
    ],
    quote: {
      text: 'The mobile solution has transformed our logistics operations from top to bottom. Our drivers have everything they need at their fingertips, while management has real-time visibility into every aspect of our delivery operations. The efficiency gains and cost savings have been substantial.',
      author: 'Carlos Rodriguez',
      position: 'COO, FastTrack Logistics'
    },
    summary: 'How we equipped a logistics company\'s mobile workforce with integrated communications and custom applications, driving significant operational improvements.'
  }
];