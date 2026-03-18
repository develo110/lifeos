'use client';

import { Layout } from '@/components/shared';
import { Hero, About, Services, Portfolio, Testimonials, Process, SocialProof, FAQ, Contact, Legal } from '@/components/sections';
import { StructuredData, websiteStructuredData } from '@/components/seo/StructuredData';
import { HeroSection, AboutSection, PortfolioProject, Testimonial, ProcessStep, SocialProof as SocialProofType, FAQItem, ContactInfo, LegalDocument } from '@/types';

// Sample hero data - will be replaced with CMS data
const heroData: HeroSection = {
  headline: 'Build Your Dream Project',
  subheading: 'Get expert help from experienced professionals to bring your vision to life',
  ctaText: 'Book a Free Consultation',
  ctaLink: '#contact',
  backgroundImage: {
    url: '/assets/Soft gradient waves of light (1).png',
    alt: 'Professional workspace with modern design',
    width: 1920,
    height: 1080,
    format: 'jpg',
  },
};

// Sample about data - will be replaced with CMS data
const aboutData: AboutSection = {
  founderName: 'ANISUR SHAHIN',
  founderPhoto: {
    url: '/assets/founder-photo.jpeg',
    alt: 'ANISUR SHAHIN, Founder and Lead Developer',
    width: 400,
    height: 400,
    format: 'jpg',
  },
  personalStory: 'After 8 years in corporate tech, I discovered my true passion lies in helping small businesses and entrepreneurs bring their digital visions to life. What started as freelance work on weekends has grown into a mission to make professional web development accessible to everyone.',
  experience: [
    '8+ years of full-stack development experience',
    'Led development teams at Fortune 500 companies',
    'Specialized in React, Node.js, and modern web technologies',
    'Successfully delivered 50+ projects for clients worldwide',
    'Expert in e-commerce, SaaS, and mobile-first design'
  ],
  mission: 'To empower small businesses and entrepreneurs with beautiful, functional websites that drive real results and help them compete in the digital marketplace.',
  coreValues: [
    'Transparency in every interaction and project milestone',
    'Quality over quantity - every line of code matters',
    'Client success is my success',
    'Continuous learning and staying ahead of technology trends',
    'Building long-term partnerships, not just completing projects'
  ],
  teamMembers: [
    {
      name: 'Mike Chen',
      role: 'UI/UX Designer',
      photo: {
        url: '/assets/team-mike.jpg',
        alt: 'Mike Chen, UI/UX Designer',
        width: 300,
        height: 300,
        format: 'jpg',
      },
      bio: 'Passionate about creating intuitive user experiences with 5+ years in design.'
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Marketing Strategist',
      photo: {
        url: '/assets/team-lisa.jpg',
        alt: 'Lisa Rodriguez, Marketing Strategist',
        width: 300,
        height: 300,
        format: 'jpg',
      },
      bio: 'Helps clients develop effective digital marketing strategies that convert.'
    }
  ]
};

// Sample services data - will be replaced with CMS data
const servicesData = [
  {
    id: 'web-development',
    title: 'Custom Web Development',
    description: 'Full-stack web applications built with modern technologies like React, Next.js, and Node.js. Scalable, secure, and optimized for performance.',
    problemsSolved: [
      'Outdated website technology causing slow performance',
      'Poor mobile experience leading to lost customers',
      'Lack of scalability for growing business needs',
      'Security vulnerabilities in legacy systems'
    ],
    targetAudience: 'Growing businesses, startups, and entrepreneurs who need a robust web presence that can scale with their success.',
    outcomes: [
      'Lightning-fast website performance (under 3 seconds load time)',
      'Mobile-first responsive design that works on all devices',
      'Scalable architecture that grows with your business',
      'Enterprise-level security and data protection',
      'SEO-optimized structure for better search rankings'
    ],
    pricing: 'Starting at $5,000',
    icon: {
      url: '/assets/icons/download (1).webp',
      alt: 'Web Development Icon',
      width: 48,
      height: 48
    }
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    description: 'Complete online stores with payment processing, inventory management, and customer analytics. Built to convert visitors into customers.',
    problemsSolved: [
      'High cart abandonment rates',
      'Complex checkout processes losing sales',
      'Poor inventory management causing overselling',
      'Lack of customer insights and analytics'
    ],
    targetAudience: 'Retail businesses, product creators, and entrepreneurs ready to sell online and maximize their revenue potential.',
    outcomes: [
      'Streamlined checkout process reducing cart abandonment',
      'Integrated payment processing with multiple options',
      'Real-time inventory management and alerts',
      'Customer analytics and sales reporting',
      'Mobile-optimized shopping experience'
    ],
    pricing: 'Starting at $8,000',
    icon: {
      url: '/assets/icons/OIP (4).webp',
      alt: 'E-commerce Icon',
      width: 48,
      height: 48
    }
  },
  {
    id: 'web-app-development',
    title: 'Web Application Development',
    description: 'Custom web applications tailored to your business processes. From CRM systems to project management tools, we build what you need.',
    problemsSolved: [
      'Manual processes eating up valuable time',
      'Disconnected systems causing data silos',
      'Lack of automation in repetitive tasks',
      'Poor user experience in existing tools'
    ],
    targetAudience: 'Businesses with unique workflows, service providers, and teams who need custom solutions to streamline their operations.',
    outcomes: [
      'Automated workflows saving hours of manual work',
      'Integrated systems with seamless data flow',
      'Custom dashboards and reporting tools',
      'User-friendly interfaces that teams actually want to use',
      'Scalable solution that adapts to your processes'
    ],
    pricing: 'Starting at $12,000',
    icon: {
      url: '/assets/icons/download (2).webp',
      alt: 'Web Application Icon',
      width: 48,
      height: 48
    }
  },
  {
    id: 'website-optimization',
    title: 'Website Optimization & Redesign',
    description: 'Transform your existing website into a high-performing, conversion-focused machine. Improve speed, user experience, and search rankings.',
    problemsSolved: [
      'Slow website speed driving visitors away',
      'Poor search engine rankings',
      'Low conversion rates from website traffic',
      'Outdated design hurting brand credibility'
    ],
    targetAudience: 'Established businesses with existing websites that need a refresh to compete in today\'s digital landscape.',
    outcomes: [
      'Dramatically improved page load speeds',
      'Higher search engine rankings and visibility',
      'Increased conversion rates and lead generation',
      'Modern, professional design that builds trust',
      'Better user experience across all devices'
    ],
    pricing: 'Starting at $3,000',
    icon: {
      url: '/assets/icons/OIP (5).webp',
      alt: 'Website Optimization Icon',
      width: 48,
      height: 48
    }
  },
  {
    id: 'maintenance-support',
    title: 'Ongoing Maintenance & Support',
    description: 'Keep your website secure, updated, and performing at its best with our comprehensive maintenance and support services.',
    problemsSolved: [
      'Security vulnerabilities from outdated software',
      'Broken functionality after updates',
      'Slow response times when issues arise',
      'Lack of regular backups and monitoring'
    ],
    targetAudience: 'Business owners who want peace of mind knowing their website is professionally maintained and monitored 24/7.',
    outcomes: [
      'Regular security updates and vulnerability patches',
      'Automated backups and disaster recovery',
      'Performance monitoring and optimization',
      'Priority support when you need help',
      'Monthly reports on website health and performance'
    ],
    pricing: 'Starting at $200/month',
    icon: {
      url: '/assets/icons/download (3).webp',
      alt: 'Maintenance & Support Icon',
      width: 48,
      height: 48
    }
  },
  {
    id: 'consulting-strategy',
    title: 'Digital Strategy Consulting',
    description: 'Get expert guidance on your digital transformation journey. From technology selection to implementation planning, we help you make the right decisions.',
    problemsSolved: [
      'Uncertainty about which technologies to choose',
      'Lack of clear digital strategy and roadmap',
      'Wasted budget on wrong technology investments',
      'Team confusion about implementation priorities'
    ],
    targetAudience: 'Business leaders and decision-makers who need expert guidance to navigate digital transformation and technology investments.',
    outcomes: [
      'Clear digital strategy and implementation roadmap',
      'Technology recommendations tailored to your needs',
      'Cost-effective solutions that maximize ROI',
      'Team alignment on digital initiatives',
      'Ongoing strategic guidance and support'
    ],
    pricing: 'Starting at $150/hour',
    icon: {
      url: '/assets/icons/OIP (6).webp',
      alt: 'Digital Strategy Consulting Icon',
      width: 48,
      height: 48
    }
  }
];

// Sample portfolio data - will be replaced with CMS data
const portfolioData: PortfolioProject[] = [
  {
    id: 'ecommerce-platform',
    clientName: 'TechStart Solutions',
    clientLogo: {
      url: '/assets/logo.png',
      alt: 'TechStart Solutions Logo',
      width: 120,
      height: 60,
      format: 'png',
    },
    problem: 'Outdated e-commerce platform causing 40% cart abandonment rate and poor mobile experience, resulting in significant revenue loss.',
    solution: 'Complete platform redesign with modern React architecture, optimized checkout flow, and mobile-first responsive design.',
    results: [
      {
        metric: 'Cart Abandonment Reduction',
        value: '65%',
        description: 'From 40% to 14% abandonment rate'
      },
      {
        metric: 'Mobile Conversion Increase',
        value: '180%',
        description: 'Mobile sales tripled within 3 months'
      },
      {
        metric: 'Revenue Growth',
        value: '$2.3M',
        description: 'Additional annual revenue generated'
      },
      {
        metric: 'Page Load Speed',
        value: '3x Faster',
        description: 'From 6s to 2s average load time'
      }
    ],
    projectImage: {
      url: '/assets/TechStart Solutions.webp',
      alt: 'TechStart Solutions E-commerce Platform Screenshot',
      width: 800,
      height: 600,
      format: 'jpg',
    },
    caseStudyUrl: 'https://example.com/case-studies/techstart-ecommerce'
  },
  {
    id: 'saas-dashboard',
    clientName: 'DataFlow Analytics',
    clientLogo: {
      url: '/assets/logo.png',
      alt: 'DataFlow Analytics Logo',
      width: 120,
      height: 60,
      format: 'png',
    },
    problem: 'Complex data visualization needs with poor user experience leading to low user adoption and high churn rates.',
    solution: 'Custom SaaS dashboard with interactive charts, real-time data updates, and intuitive user interface design.',
    results: [
      {
        metric: 'User Adoption Rate',
        value: '+250%',
        description: 'Daily active users increased significantly'
      },
      {
        metric: 'Customer Churn Reduction',
        value: '45%',
        description: 'Monthly churn rate decreased'
      },
      {
        metric: 'User Session Duration',
        value: '+320%',
        description: 'Average session time increased'
      }
    ],
    projectImage: {
      url: '/assets/DataFlow Analytics.webp',
      alt: 'DataFlow Analytics Dashboard Screenshot',
      width: 800,
      height: 600,
      format: 'jpg',
    },
    caseStudyUrl: 'https://example.com/case-studies/dataflow-dashboard'
  },
  {
    id: 'restaurant-app',
    clientName: 'Bella Vista Restaurant',
    problem: 'No online presence during COVID-19, losing customers to competitors with delivery and online ordering systems.',
    solution: 'Full-stack web application with online ordering, payment integration, and customer management system.',
    results: [
      {
        metric: 'Online Orders',
        value: '400+',
        description: 'Monthly online orders within 2 months'
      },
      {
        metric: 'Revenue Recovery',
        value: '85%',
        description: 'Pre-pandemic revenue levels restored'
      },
      {
        metric: 'Customer Database',
        value: '1,200+',
        description: 'New customer registrations'
      }
    ],
    projectImage: {
      url: '/assets/restaurant-app.webp',
      alt: 'Bella Vista Restaurant Online Ordering System',
      width: 800,
      height: 600,
      format: 'jpg',
    }
  },
  {
    id: 'fitness-platform',
    clientName: 'FitLife Coaching',
    clientLogo: {
      url: '/assets/logo.png',
      alt: 'FitLife Coaching Logo',
      width: 120,
      height: 60,
      format: 'png',
    },
    problem: 'Manual client management and workout tracking causing administrative overhead and poor client experience.',
    solution: 'Comprehensive fitness platform with client portals, workout tracking, progress analytics, and automated scheduling.',
    results: [
      {
        metric: 'Client Capacity Increase',
        value: '300%',
        description: 'From 20 to 80 active clients'
      },
      {
        metric: 'Administrative Time Saved',
        value: '15 hrs/week',
        description: 'Automated scheduling and tracking'
      },
      {
        metric: 'Client Retention Rate',
        value: '92%',
        description: 'Improved from 65% retention'
      },
      {
        metric: 'Revenue Growth',
        value: '$180K',
        description: 'Annual revenue increase'
      }
    ],
    projectImage: {
      url: '/assets/FitLife Coaching.webp',
      alt: 'FitLife Coaching Platform Screenshot',
      width: 800,
      height: 600,
      format: 'jpg',
    },
    caseStudyUrl: 'https://example.com/case-studies/fitlife-platform'
  }
];

// Sample testimonials data - will be replaced with CMS data
const testimonialsData: Testimonial[] = [
  {
    id: 'testimonial-1',
    clientName: 'Jennifer Martinez',
    clientTitle: 'CEO',
    clientCompany: 'TechStart Solutions',
    clientPhoto: {
      url: '/assets/jenifer.jpeg',
      alt: 'Jennifer Martinez, CEO of TechStart Solutions',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'Working with Sarah transformed our entire business. The new e-commerce platform not only looks amazing but has increased our revenue by over $2M annually. The attention to detail and commitment to our success was exceptional.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    specificOutcomes: [
      '65% reduction in cart abandonment',
      '$2.3M additional annual revenue',
      '180% increase in mobile conversions',
      '3x faster page load speeds'
    ],
    rating: 5
  },
  {
    id: 'testimonial-2',
    clientName: 'Michael Chen',
    clientTitle: 'Founder',
    clientCompany: 'DataFlow Analytics',
    clientPhoto: {
      url: '/assets/man.jpeg',
      alt: 'Michael Chen, Founder of DataFlow Analytics',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'The custom dashboard Sarah built for us completely changed how our users interact with data. User adoption increased by 250% and our churn rate dropped significantly. She truly understood our vision and delivered beyond expectations.',
    specificOutcomes: [
      '250% increase in user adoption',
      '45% reduction in customer churn',
      '320% longer user sessions',
      'Real-time data visualization'
    ],
    rating: 5
  },
  {
    id: 'testimonial-3',
    clientName: 'Maria Rodriguez',
    clientTitle: 'Owner',
    clientCompany: 'Bella Vista Restaurant',
    clientPhoto: {
      url: '/assets/man.jpeg',
      alt: 'Maria Rodriguez, Owner of Bella Vista Restaurant',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'During COVID-19, Sarah saved our restaurant. The online ordering system she built helped us recover 85% of our pre-pandemic revenue within just 2 months. Her quick turnaround and understanding of our urgent needs was incredible.',
    specificOutcomes: [
      '400+ monthly online orders',
      '85% revenue recovery',
      '1,200+ new customer registrations',
      'Seamless payment integration'
    ],
    rating: 5
  },
  {
    id: 'testimonial-4',
    clientName: 'David Thompson',
    clientTitle: 'Head Coach',
    clientCompany: 'FitLife Coaching',
    clientPhoto: {
      url: '/assets/man.jpeg',
      alt: 'David Thompson, Head Coach at FitLife Coaching',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'The fitness platform Sarah developed allowed me to scale from 20 to 80 clients while actually working fewer hours. The automated features save me 15 hours per week, and my client retention rate is now 92%. This investment paid for itself in the first month.',
    specificOutcomes: [
      '300% increase in client capacity',
      '15 hours/week time savings',
      '92% client retention rate',
      '$180K annual revenue increase'
    ],
    rating: 5
  },
  {
    id: 'testimonial-5',
    clientName: 'Sarah Kim',
    clientTitle: 'Marketing Director',
    clientCompany: 'GrowthTech Inc',
    clientPhoto: {
      url: '/assets/man.jpeg',
      alt: 'Sarah Kim, Marketing Director at GrowthTech Inc',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'Sarah delivered a marketing automation platform that exceeded all our expectations. The ROI was immediate - we saw a 400% increase in qualified leads within the first quarter. Her technical expertise combined with business understanding is rare.',
    specificOutcomes: [
      '400% increase in qualified leads',
      '60% reduction in manual tasks',
      '25% improvement in conversion rates',
      'Automated email campaigns'
    ],
    rating: 5
  }
];

// Sample process data - will be replaced with CMS data
const processData: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Discovery & Planning',
    description: 'We start by understanding your business goals, target audience, and project requirements through detailed discussions and research.',
    timeline: '1-2 weeks',
    clientResponsibilities: [
      'Provide business requirements and goals',
      'Share existing brand materials and assets',
      'Participate in discovery calls and workshops',
      'Review and approve project scope'
    ],
    deliverables: [
      'Project scope and timeline document',
      'Technical requirements specification',
      'Wireframes and user flow diagrams',
      'Project kickoff presentation'
    ],
    icon: {
      url: '/assets/icons/createimg-ai.png',
      alt: 'Discovery and Planning Icon',
      width: 48,
      height: 48,
      format: 'svg'
    }
  },
  {
    stepNumber: 2,
    title: 'Design & Prototyping',
    description: 'Our design team creates beautiful, user-friendly interfaces that align with your brand and convert visitors into customers.',
    timeline: '2-3 weeks',
    clientResponsibilities: [
      'Provide feedback on design concepts',
      'Supply content and imagery',
      'Approve design iterations',
      'Test prototype functionality'
    ],
    deliverables: [
      'High-fidelity design mockups',
      'Interactive prototype',
      'Design system and style guide',
      'Mobile and desktop layouts'
    ],
    icon: {
      url: '/assets/icons/createimg-ai (1).png',
      alt: 'Design and Prototyping Icon',
      width: 48,
      height: 48,
      format: 'svg'
    }
  },
  {
    stepNumber: 3,
    title: 'Development & Integration',
    description: 'We build your website using modern technologies, ensuring fast performance, security, and scalability.',
    timeline: '3-6 weeks',
    clientResponsibilities: [
      'Provide final content and assets',
      'Review development progress',
      'Test functionality on staging site',
      'Prepare for content migration'
    ],
    deliverables: [
      'Fully functional website',
      'Content management system',
      'Third-party integrations',
      'Performance optimization'
    ],
    icon: {
      url: '/assets/icons/createimg-ai (2).png',
      alt: 'Development and Integration Icon',
      width: 48,
      height: 48,
      format: 'svg'
    }
  },
  {
    stepNumber: 4,
    title: 'Testing & Quality Assurance',
    description: 'Comprehensive testing across devices, browsers, and user scenarios to ensure everything works perfectly.',
    timeline: '1-2 weeks',
    clientResponsibilities: [
      'Participate in user acceptance testing',
      'Report any issues or concerns',
      'Approve final functionality',
      'Prepare launch checklist'
    ],
    deliverables: [
      'Cross-browser compatibility testing',
      'Mobile responsiveness verification',
      'Performance and security audits',
      'Bug fixes and optimizations'
    ],
    icon: {
      url: '/assets/icons/createimg-ai (3).png',
      alt: 'Testing and Quality Assurance Icon',
      width: 48,
      height: 48,
      format: 'svg'
    }
  },
  {
    stepNumber: 5,
    title: 'Launch & Deployment',
    description: 'We handle the technical aspects of launching your website and ensure a smooth transition to the live environment.',
    timeline: '1 week',
    clientResponsibilities: [
      'Provide hosting and domain access',
      'Review pre-launch checklist',
      'Approve final launch timing',
      'Coordinate marketing announcements'
    ],
    deliverables: [
      'Live website deployment',
      'SSL certificate installation',
      'Analytics and tracking setup',
      'Launch day support'
    ],
    icon: {
      url: '/assets/icons/createimg-ai (4).png',
      alt: 'Launch and Deployment Icon',
      width: 48,
      height: 48,
      format: 'svg'
    }
  },
  {
    stepNumber: 6,
    title: 'Support & Optimization',
    description: 'Ongoing support, maintenance, and optimization to ensure your website continues to perform at its best.',
    timeline: 'Ongoing',
    clientResponsibilities: [
      'Monitor website performance',
      'Provide feedback on user experience',
      'Request updates and improvements',
      'Maintain content freshness'
    ],
    deliverables: [
      '30-day post-launch support',
      'Performance monitoring reports',
      'Security updates and backups',
      'Training and documentation'
    ],
    icon: {
      url: '/assets/icons/createimg-ai (5).png',
      alt: 'Support and Optimization Icon',
      width: 48,
      height: 48,
      format: 'svg'
    }
  }
];

// Sample social proof data - will be replaced with CMS data
const socialProofData = {
  clientLogos: [
    {
      url: '/assets/logos/logos.webp',
      alt: 'TechStart Solutions Logo',
      width: 120,
      height: 60,
    },
    {
      url: '/assets/logos/data.png',
      alt: 'DataFlow Analytics Logo',
      width: 120,
      height: 60,
    },
    {
      url: '/assets/logos/bellavista.webp',
      alt: 'Bella Vista Restaurant Logo',
      width: 120,
      height: 60,
    },
    {
      url: '/assets/logos/Asset_FITlife-Logo-A-Black.png',
      alt: 'FitLife Coaching Logo',
      width: 120,
      height: 60,
    },
    {
      url: '/assets/logos/OIP.webp',
      alt: 'GrowthTech Inc Logo',
      width: 120,
      height: 60,
    },
    {
      url: '/assets/logos/OIP (2).webp',
      alt: 'Innovate Digital Logo',
      width: 120,
      height: 60,
    },
    {
      url: '/assets/logos/OIP (3).webp',
      alt: 'Nexus Ventures Logo',
      width: 120,
      height: 60,
    }
  ],
  statistics: [
    {
      number: '50+',
      label: 'Projects Completed',
      description: 'Successfully delivered projects across various industries'
    },
    {
      number: '8+',
      label: 'Years Experience',
      description: 'Building digital solutions for businesses worldwide'
    },
    {
      number: '$5M+',
      label: 'Client Revenue Generated',
      description: 'Measurable business impact through our solutions'
    },
    {
      number: '98%',
      label: 'Client Satisfaction',
      description: 'Based on post-project surveys and testimonials'
    }
  ],
  socialMediaLinks: [
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/anisur-rohman-b34595395/',
      followerCount: 2500
    },
    {
      platform: 'Twitter',
      url: 'https://twitter.com/sarahdev',
      followerCount: 1800
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/develo110',
      followerCount: 950
    },
    {
      platform: 'Instagram',
      url: 'https://www.instagram.com/unknown.bugdiaries_09/',
      followerCount: 1200
    }
  ]
};

// Sample FAQ data - will be replaced with CMS data
const faqData: FAQItem[] = [
  {
    id: 'pricing-structure',
    question: 'How do you structure your pricing?',
    answer: 'I offer transparent, project-based pricing with no hidden fees. Each project is quoted based on scope, complexity, and timeline. I provide detailed estimates that break down costs for design, development, testing, and deployment. Payment is typically split into milestones: 30% upfront, 40% at midpoint, and 30% upon completion.',
    category: 'pricing',
    relatedLink: '#contact'
  },
  {
    id: 'pricing-range',
    question: 'What is your typical price range for projects?',
    answer: 'Project costs typically range from $3,000 for simple websites to $25,000+ for complex web applications. The final price depends on features, integrations, custom functionality, and design complexity. I always provide a detailed quote after our initial consultation so you know exactly what to expect.',
    category: 'pricing'
  },
  {
    id: 'timeline-typical',
    question: 'How long does a typical project take?',
    answer: 'Most projects are completed within 4-8 weeks from start to finish. Simple websites take 2-4 weeks, while complex applications can take 8-12 weeks. Timeline depends on project scope, feedback cycles, and content availability. I provide a detailed project timeline during the planning phase.',
    category: 'timeline'
  },
  {
    id: 'timeline-rush',
    question: 'Can you accommodate rush projects?',
    answer: 'Yes, I can work with urgent timelines when possible. Rush projects (under 3 weeks) may incur a 25-50% expedite fee depending on scope and current workload. I recommend booking at least 4-6 weeks in advance for optimal results and pricing.',
    category: 'timeline'
  },
  {
    id: 'support-ongoing',
    question: 'What ongoing support do you provide?',
    answer: 'All projects include 30 days of free support after launch for bug fixes and minor adjustments. I also offer monthly maintenance packages starting at $200/month that include updates, backups, security monitoring, and priority support. One-off support is available at $150/hour.',
    category: 'support',
    relatedLink: '#services'
  },
  {
    id: 'support-training',
    question: 'Do you provide training on how to use my website?',
    answer: 'Absolutely! Every project includes a 1-hour training session where I walk you through your website\'s admin panel, show you how to update content, add new pages, and manage basic settings. I also provide written documentation and video tutorials for future reference.',
    category: 'support'
  },
  {
    id: 'payment-methods',
    question: 'What payment methods do you accept?',
    answer: 'I accept bank transfers, credit cards (via Stripe), and PayPal. For international clients, I also accept wire transfers. All payments are secured and processed through established payment platforms. Invoices are sent electronically with detailed breakdowns.',
    category: 'payment'
  },
  {
    id: 'payment-schedule',
    question: 'When are payments due?',
    answer: 'Payment follows a milestone-based schedule: 30% deposit to start the project, 40% at the midpoint review, and 30% upon project completion and your approval. This ensures you\'re comfortable with progress before making payments and helps maintain project momentum.',
    category: 'payment'
  },
  {
    id: 'revisions-included',
    question: 'How many revisions are included?',
    answer: 'Each project phase includes up to 3 rounds of revisions. This covers design mockups, development milestones, and final review. Additional revisions beyond the included amount are billed at $150/hour. I encourage detailed feedback early in the process to minimize extensive revisions later.',
    category: 'revisions'
  },
  {
    id: 'revisions-major-changes',
    question: 'What if I want major changes during development?',
    answer: 'Major scope changes are handled through a change request process. I\'ll provide a detailed estimate for the additional work, including time and cost implications. Small adjustments are usually accommodated within the existing scope, but significant feature additions require approval and additional budget.',
    category: 'revisions'
  },
  {
    id: 'process-getting-started',
    question: 'What\'s the first step to get started?',
    answer: 'The first step is a free 30-minute consultation call where we discuss your project goals, requirements, and timeline. After that, I provide a detailed proposal with scope, timeline, and pricing. Once approved, we sign a contract and you make the initial deposit to begin work.',
    category: 'other',
    relatedLink: '#contact'
  },
  {
    id: 'technology-stack',
    question: 'What technologies do you use?',
    answer: 'I specialize in modern web technologies including React, Next.js, Node.js, and TypeScript for development. For styling, I use Tailwind CSS and for databases, I work with PostgreSQL, MongoDB, and Firebase. I choose the best technology stack based on your specific project needs and long-term goals.',
    category: 'other'
  }
];

// Sample contact data - will be replaced with CMS data
const contactData: ContactInfo = {
  email: 'developeranis123@gmail.com',
  whatsappNumber: '+917099266559',
  calendlyUrl: 'https://calendly.com/sarah-johnson/consultation',
  responseTimeExpectation: 'Within 24 hours during business days'
};

// Sample legal data - will be replaced with CMS data
const legalData: LegalDocument[] = [
  {
    id: 'privacy-policy',
    type: 'privacy',
    title: 'Privacy Policy',
    content: `<h3>Information We Collect</h3>
<p>We collect information you provide directly to us, such as when you:</p>
<ul>
<li>Fill out our contact form</li>
<li>Subscribe to our newsletter</li>
<li>Book a consultation through our calendar</li>
<li>Communicate with us via email or WhatsApp</li>
</ul>

<h3>How We Use Your Information</h3>
<p>We use the information we collect to:</p>
<ul>
<li>Respond to your inquiries and provide customer service</li>
<li>Send you project updates and important communications</li>
<li>Improve our website and services</li>
<li>Comply with legal obligations</li>
</ul>

<h3>Information Sharing</h3>
<p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with:</p>
<ul>
<li>Service providers who assist us in operating our website and conducting business</li>
<li>Legal authorities when required by law</li>
</ul>

<h3>Data Security</h3>
<p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>

<h3>Your Rights</h3>
<p>You have the right to:</p>
<ul>
<li>Access the personal information we hold about you</li>
<li>Request correction of inaccurate information</li>
<li>Request deletion of your personal information</li>
<li>Opt out of marketing communications</li>
</ul>

<h3>Contact Us</h3>
<p>If you have questions about this Privacy Policy, please contact us at sarah@example.com.</p>`,
    lastUpdated: new Date('2024-01-15')
  },
  {
    id: 'terms-of-service',
    type: 'terms',
    title: 'Terms of Service',
    content: `<h3>Acceptance of Terms</h3>
<p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>

<h3>Services</h3>
<p>We provide web development, design, and consulting services. All services are subject to availability and our acceptance of your project.</p>

<h3>Project Scope and Changes</h3>
<p>Project scope is defined in the signed proposal. Any changes to the scope must be agreed upon in writing and may result in additional charges.</p>

<h3>Payment Terms</h3>
<p>Payment schedule follows a milestone-based approach:</p>
<ul>
<li>30% deposit required to start the project</li>
<li>40% due at midpoint review</li>
<li>30% due upon project completion</li>
</ul>
<p>Late payments may incur a 1.5% monthly service charge.</p>

<h3>Intellectual Property</h3>
<p>Upon full payment, you will own the custom code and design elements created specifically for your project. Third-party components and frameworks remain under their respective licenses.</p>

<h3>Warranties and Disclaimers</h3>
<p>We warrant that services will be performed in a professional manner. However, we make no warranties regarding specific results or outcomes.</p>

<h3>Limitation of Liability</h3>
<p>Our liability is limited to the amount paid for services. We are not liable for indirect, incidental, or consequential damages.</p>

<h3>Termination</h3>
<p>Either party may terminate the agreement with 30 days written notice. You will be charged for work completed up to the termination date.</p>`,
    lastUpdated: new Date('2024-01-15')
  },
  {
    id: 'refund-policy',
    type: 'refund',
    title: 'Refund Policy',
    content: `<h3>Satisfaction Guarantee</h3>
<p>We stand behind the quality of our work and offer a satisfaction guarantee on all projects.</p>

<h3>Refund Eligibility</h3>
<p>Refunds may be considered in the following circumstances:</p>
<ul>
<li>Project deliverables do not meet the agreed-upon specifications</li>
<li>We are unable to complete the project due to technical limitations</li>
<li>Mutual agreement to terminate the project</li>
</ul>

<h3>Refund Process</h3>
<p>To request a refund:</p>
<ol>
<li>Contact us within 30 days of project completion</li>
<li>Provide detailed explanation of the issue</li>
<li>Allow us opportunity to address concerns</li>
<li>If resolution is not possible, refund will be processed</li>
</ol>

<h3>Refund Amounts</h3>
<p>Refund amounts are calculated based on work completed:</p>
<ul>
<li>If project is less than 25% complete: Full refund minus deposit processing fees</li>
<li>If project is 25-50% complete: 50% refund</li>
<li>If project is 50-75% complete: 25% refund</li>
<li>If project is more than 75% complete: No refund available</li>
</ul>

<h3>Non-Refundable Items</h3>
<p>The following are non-refundable:</p>
<ul>
<li>Third-party licenses and subscriptions purchased for your project</li>
<li>Domain registration and hosting setup fees</li>
<li>Work completed and approved in previous milestones</li>
</ul>

<h3>Processing Time</h3>
<p>Approved refunds will be processed within 10 business days using the original payment method.</p>`,
    lastUpdated: new Date('2024-01-15')
  },
  {
    id: 'gst-registration',
    type: 'gst',
    title: 'GST & Registration Details',
    content: `<h3>Business Registration</h3>
<p><strong>Business Name:</strong> ANISUR SHAHIN Web Development Services</p>
<p><strong>ABN:</strong> 12 345 678 901</p>
<p><strong>Business Address:</strong> 123 Tech Street, Digital City, DC 12345</p>

<h3>GST Information</h3>
<p><strong>GST Registration:</strong> Yes, we are registered for GST</p>
<p><strong>GST Number:</strong> 12345678901</p>
<p><strong>GST Rate:</strong> 10% GST applies to all services for Australian clients</p>

<h3>Tax Invoicing</h3>
<p>All invoices include:</p>
<ul>
<li>Our business name and ABN</li>
<li>Your business name and address</li>
<li>Invoice date and number</li>
<li>Description of services provided</li>
<li>GST amount (where applicable)</li>
<li>Total amount payable</li>
</ul>

<h3>International Clients</h3>
<p>GST does not apply to services provided to international clients outside Australia. International invoices will clearly indicate "GST-Free Export" status.</p>

<h3>Record Keeping</h3>
<p>We maintain detailed records of all transactions in accordance with Australian Tax Office requirements. Copies of invoices and receipts are available upon request.</p>

<h3>Tax Compliance</h3>
<p>We are committed to full compliance with Australian taxation laws and regulations. Our GST is remitted quarterly to the Australian Tax Office.</p>

<h3>Questions</h3>
<p>For any questions regarding GST, invoicing, or tax matters, please contact our accounts team at accounts@example.com.</p>`,
    lastUpdated: new Date('2024-01-15')
  }
];

export default function Home() {
  return (
    <>
      {/* Structured Data for SEO */}
      <StructuredData type="person" data={websiteStructuredData.person} />
      <StructuredData type="organization" data={websiteStructuredData.organization} />
      {websiteStructuredData.services.map((service, index) => (
        <StructuredData key={index} type="service" data={service} />
      ))}

      <Layout
        companyName="LifeOs"
        contactEmail="contact@example.com"
        whatsappNumber="+1234567890"
      >
        {/* Hero Section */}
        <Hero data={heroData} isVisible={true} />

        {/* About Section */}
        <About data={aboutData} isVisible={true} />

        {/* Portfolio Section */}
        <Portfolio data={portfolioData} isVisible={true} />

        {/* Services Section */}
        <Services data={servicesData} isVisible={true} onConversion={(event) => console.log('Conversion event:', event)} />

        {/* Testimonials Section */}
        <Testimonials data={testimonialsData} isVisible={true} />

        {/* Process Section */}
        <Process data={processData} isVisible={true} />

        {/* Social Proof Section */}
        <SocialProof data={socialProofData} isVisible={true} />

        {/* FAQ Section */}
        <FAQ data={faqData} isVisible={true} />

        {/* Contact Section */}
        <Contact data={contactData} isVisible={true} />

        {/* Legal Section */}
        <Legal data={legalData} isVisible={true} />
      </Layout>
    </>
  );
}

