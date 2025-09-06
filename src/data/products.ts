export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  price: string;
  features: string[];
  specifications: Record<string, string>;
  fullDescription: string;
  benefits: string[];
}

export const products: Product[] = [
  {
    id: 'unified-communications',
    title: 'UniComm Pro',
    description: 'All-in-one unified communications platform for seamless collaboration across your organization.',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Communications',
    price: 'From $29/user/month',
    features: [
      'Integrated voice, video, and messaging',
      'Team collaboration workspaces',
      'File sharing and co-editing',
      'Mobile and desktop applications',
      'Calendar and scheduling integration',
      'End-to-end encryption'
    ],
    specifications: {
      'Deployment': 'Cloud-based or on-premises',
      'Scalability': 'Up to 10,000 users',
      'Mobile Support': 'iOS, Android, and Web',
      'Desktop Support': 'Windows, macOS, Linux',
      'Security': 'TLS, SRTP, AES-256 encryption',
      'Compliance': 'GDPR, HIPAA, SOC 2'
    },
    fullDescription: 'UniComm Pro is our flagship unified communications platform that brings together voice, video, messaging, and collaboration tools in a single, intuitive interface. Designed for modern workplaces, it enables seamless communication across devices and locations, enhancing productivity and teamwork. With robust security features and flexible deployment options, UniComm Pro adapts to your organization\'s unique needs.',
    benefits: [
      'Streamlined communication across multiple channels',
      'Enhanced collaboration and team productivity',
      'Reduced communication costs',
      'Flexible work from anywhere capabilities',
      'Simplified IT management',
      'Enterprise-grade security and reliability'
    ]
  },
  {
    id: 'voip-solutions',
    title: 'VoiceConnect Pro',
    description: 'Enterprise-grade VoIP phone system with advanced call management features.',
    image: 'https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Voice',
    price: 'From $19/user/month',
    features: [
      'HD voice quality',
      'Advanced call routing',
      'Auto-attendant and IVR',
      'Voicemail to email',
      'Call analytics and reporting',
      'CRM integration'
    ],
    specifications: {
      'Deployment': 'Cloud-based or on-premises',
      'Capacity': 'Unlimited concurrent calls',
      'Codecs': 'G.711, G.722, Opus',
      'Phone Support': 'SIP compatible devices',
      'Integration': 'REST API, WebRTC',
      'Reliability': '99.999% uptime SLA'
    },
    fullDescription: 'VoiceConnect Pro is a feature-rich VoIP solution that transforms business telephony. It combines the reliability of traditional phone systems with the flexibility and advanced features of modern cloud communications. With crystal-clear voice quality and sophisticated call management capabilities, VoiceConnect Pro enhances customer communication while reducing costs.',
    benefits: [
      'Significant cost savings over traditional phone systems',
      'Enhanced call quality and reliability',
      'Advanced call management capabilities',
      'Detailed analytics for performance optimization',
      'Seamless integration with business applications',
      'Scalability to grow with your business'
    ]
  },
  {
    id: 'security-systems',
    title: 'SecureComm Shield',
    description: 'Comprehensive security solution for protecting your communications infrastructure.',
    image: 'https://images.pexels.com/photos/5473302/pexels-photo-5473302.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Security',
    price: 'From $35/user/month',
    features: [
      'End-to-end encryption',
      'Advanced threat protection',
      'Secure messaging and file sharing',
      'Multi-factor authentication',
      'DLP (Data Loss Prevention)',
      'Security analytics and alerting'
    ],
    specifications: {
      'Encryption': 'AES-256, TLS 1.3',
      'Authentication': 'SAML, OAuth 2.0, LDAP',
      'Compliance': 'GDPR, HIPAA, PCI-DSS, SOC 2',
      'Monitoring': 'Real-time threat detection',
      'Deployment': 'Cloud, hybrid, or on-premises',
      'Backup': 'Geo-redundant, encrypted storage'
    },
    fullDescription: 'SecureComm Shield provides enterprise-grade security for your entire communications infrastructure. It protects against data breaches, unauthorized access, and sophisticated cyber threats through multiple layers of security. With comprehensive encryption, advanced authentication, and continuous monitoring, SecureComm Shield ensures your sensitive communications remain private and secure.',
    benefits: [
      'Protection against data breaches and leaks',
      'Compliance with industry regulations',
      'Prevention of unauthorized access',
      'Early detection of security threats',
      'Secure remote work capabilities',
      'Peace of mind for sensitive communications'
    ]
  },
  {
    id: 'network-hardware',
    title: 'NetPro Series Router',
    description: 'High-performance network router designed for enterprise environments.',
    image: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Hardware',
    price: 'From $1,999',
    features: [
      'Next-gen firewall capabilities',
      'Advanced traffic management',
      'SD-WAN integration',
      'High-speed interfaces',
      'Redundant power supplies',
      'Centralized management'
    ],
    specifications: {
      'Throughput': 'Up to 10 Gbps',
      'Interfaces': '8x 1GbE, 4x 10GbE SFP+',
      'Security': 'IPsec VPN, IPS, Application Control',
      'Routing': 'BGP, OSPF, RIP, static routing',
      'Form Factor': '1U rack-mountable',
      'Management': 'Web UI, CLI, API'
    },
    fullDescription: 'The NetPro Series Router delivers enterprise-grade networking performance with integrated security features. Built for reliability and performance, it provides robust connectivity for mission-critical environments. Its advanced traffic management capabilities optimize bandwidth utilization, while the integrated security features protect your network from threats.',
    benefits: [
      'Superior network performance and reliability',
      'Integrated security features',
      'Simplified network management',
      'Optimized bandwidth utilization',
      'Seamless scalability for growing networks',
      'Reduced total cost of ownership'
    ]
  },
  {
    id: 'cloud-pbx',
    title: 'CloudPBX Enterprise',
    description: 'Cloud-based phone system with advanced business features and global reach.',
    image: 'https://images.pexels.com/photos/1181334/pexels-photo-1181334.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Voice',
    price: 'From $24/user/month',
    features: [
      'Unlimited calling',
      'Advanced call routing',
      'Virtual receptionist',
      'Call recording',
      'Global number availability',
      'Mobile app integration'
    ],
    specifications: {
      'Deployment': 'Pure cloud',
      'Capacity': 'Unlimited users',
      'International Coverage': '90+ countries',
      'Number Types': 'Local, toll-free, porting',
      'Analytics': 'Real-time dashboards',
      'Reliability': '99.99% uptime SLA'
    },
    fullDescription: 'CloudPBX Enterprise is a full-featured cloud phone system designed specifically for business needs. It provides all the functionality of a traditional PBX with the flexibility, scalability, and cost-efficiency of the cloud. With global coverage and advanced features, CloudPBX Enterprise enables seamless communication for businesses of all sizes.',
    benefits: [
      'Elimination of hardware maintenance costs',
      'Rapid deployment and provisioning',
      'Business continuity during disruptions',
      'Easy scalability as business grows',
      'Global presence with local numbers',
      'Professional call handling capabilities'
    ]
  },
  {
    id: 'video-conferencing',
    title: 'VideoMeet Pro',
    description: 'High-definition video conferencing solution for immersive virtual meetings.',
    image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Video',
    price: 'From $25/user/month',
    features: [
      'HD video and audio',
      'Screen sharing and annotation',
      'Background noise suppression',
      'Virtual backgrounds',
      'Meeting recording and transcription',
      'Breakout rooms'
    ],
    specifications: {
      'Video Quality': 'Up to 1080p HD',
      'Participants': 'Up to 250 per meeting',
      'Security': 'E2E encryption, meeting passwords',
      'Integration': 'Calendar, email, and workflow apps',
      'Devices': 'Desktop, mobile, conference room systems',
      'Bandwidth': 'Adaptive to network conditions'
    },
    fullDescription: 'VideoMeet Pro delivers an immersive video conferencing experience with crystal-clear audio and high-definition video. Designed for seamless collaboration, it provides a comprehensive set of tools for effective virtual meetings, webinars, and team collaboration. Its adaptive technology ensures optimal performance across varying network conditions.',
    benefits: [
      'Reduced travel costs and carbon footprint',
      'Increased meeting productivity and engagement',
      'Seamless collaboration across locations',
      'Easy participation from any device',
      'Enhanced presentation capabilities',
      'Integrated workflow with business applications'
    ]
  }
];