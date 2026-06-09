export interface Project {
  title: string;
  organization: string;
  domain: string;
  role: string;
  description: string;
  keyContributions: string[];
  technologies: string[];
  impact: string[];
  imageUrl: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: 'frontend' | 'angular' | 'enterprise' | 'tools';
}

export interface Stat {
  value: string;
  label: string;
}

export interface Company {
  name: string;
  logo: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface Expertise {
  icon: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  projects: [
    {
      title: 'Digital Lending Platform (DLP)',
      organization: 'Care Analytic',
      domain: 'Fintech / Digital Lending',
      role: 'Senior Angular Developer',
      description: 'Enterprise-grade platform handling end-to-end loan origination, processing, and disbursement for over 100,000 active users.',
      keyContributions: [
        'Architected modular Angular component library',
        'Developed reactive forms with complex validations',
        'Integrated secure REST APIs for payment processing',
        'Optimized application performance by 40%',
        'Implemented role-based access control (RBAC)'
      ],
      technologies: ['Angular 16', 'TypeScript', 'RxJS', 'Angular Material', 'SCSS', 'JWT', 'REST APIs'],
      impact: [
        'Reduced UI redundancy by 60%',
        'Improved application load time by 40%',
        'Streamlined loan application workflow',
        'Enhanced security for sensitive financial data'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
    },
    {
      title: 'Loan Management System (LMS)',
      organization: 'Care Analytic',
      domain: 'Banking / Loan Servicing',
      role: 'Senior Angular Developer',
      description: 'Comprehensive system for managing loan portfolios, payment scheduling, and collections with real-time reporting.',
      keyContributions: [
        'Built dynamic dashboards with real-time updates',
        'Developed scalable state management architecture',
        'Integrated WebSocket for live data synchronization',
        'Created reusable chart components for analytics'
      ],
      technologies: ['Angular 15', 'TypeScript', 'RxJS', 'NgRx', 'SCSS', 'WebSocket'],
      impact: [
        'Improved collections efficiency by 35%',
        'Enabled real-time portfolio monitoring',
        'Reduced development time for new features'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop'
    },
    {
      title: 'Merchant Banker Platform',
      organization: 'NSEIT',
      domain: 'Capital Markets / IPO Management',
      role: 'Angular Developer',
      description: 'Platform for managing IPO workflows, bid tracking, and allotment processes for merchant banking operations.',
      keyContributions: [
        'Developed responsive UI for IPO application management',
        'Implemented complex form wizards with validation',
        'Integrated market data APIs for real-time updates',
        'Built compliance reporting features'
      ],
      technologies: ['Angular 14', 'TypeScript', 'Bootstrap', 'REST APIs', 'SCSS'],
      impact: [
        'Streamlined IPO application processing',
        'Improved user experience for bankers',
        'Enhanced data accuracy in reporting'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop'
    },
    {
      title: 'Code of Ethics (COE) Portal',
      organization: 'NSEIT',
      domain: 'Enterprise Compliance',
      role: 'Angular Developer',
      description: 'Secure employee onboarding and compliance training portal with certification tracking.',
      keyContributions: [
        'Built onboarding workflow with multi-step forms',
        'Implemented JWT-based authentication system',
        'Developed assessment modules with real-time scoring',
        'Created certificate generation functionality'
      ],
      technologies: ['Angular 13', 'TypeScript', 'Reactive Forms', 'JWT', 'Angular Material'],
      impact: [
        'Automated employee onboarding process',
        'Reduced manual paperwork significantly',
        'Improved compliance tracking'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop'
    },
    {
      title: 'Wealth & Custody Banking Platform',
      organization: 'LTM',
      domain: 'Private Banking / Wealth Management',
      role: 'Junior Angular Developer',
      description: 'High-performance platform for portfolio tracking, asset allocation, and wealth management analytics.',
      keyContributions: [
        'Developed portfolio overview dashboards',
        'Created reusable UI components for the team',
        'Implemented responsive design for all devices',
        'Wrote comprehensive unit tests'
      ],
      technologies: ['Angular 12', 'TypeScript', 'SCSS', 'Jasmine', 'Bootstrap'],
      impact: [
        'Delivered production-ready features on schedule',
        'Contributed to component library adoption',
        'Maintained high code quality standards'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=500&fit=crop'
    }
  ] as Project[],

  skills: [
    { name: 'Angular', icon: '⚡', category: 'angular' },
    { name: 'TypeScript', icon: '📘', category: 'frontend' },
    { name: 'JavaScript', icon: '🟨', category: 'frontend' },
    { name: 'HTML5', icon: '🌐', category: 'frontend' },
    { name: 'SCSS', icon: '🎨', category: 'frontend' },
    { name: 'RxJS', icon: '🔄', category: 'angular' },
    { name: 'Angular Material', icon: '📦', category: 'angular' },
    { name: 'Reactive Forms', icon: '📝', category: 'angular' },
    { name: 'Angular Signals', icon: '📡', category: 'angular' },
    { name: 'Lazy Loading', icon: '⚡', category: 'angular' },
    { name: 'NgRx', icon: '🔧', category: 'angular' },
    { name: 'REST APIs', icon: '🔌', category: 'enterprise' },
    { name: 'JWT', icon: '🔐', category: 'enterprise' },
    { name: 'Role-Based Auth', icon: '🛡️', category: 'enterprise' },
    { name: 'Dashboard Systems', icon: '📊', category: 'enterprise' },
    { name: 'Agile Methodology', icon: '🔄', category: 'enterprise' },
    { name: 'Git', icon: '💾', category: 'tools' },
    { name: 'Postman', icon: '📮', category: 'tools' },
    { name: 'VS Code', icon: '💻', category: 'tools' },
    { name: 'Chrome DevTools', icon: '🔍', category: 'tools' }
  ] as Skill[],

  categories: [
    { key: 'frontend', label: 'Frontend Engineering' },
    { key: 'angular', label: 'Angular Ecosystem' },
    { key: 'enterprise', label: 'Enterprise Development' },
    { key: 'tools', label: 'Tools & Workflow' }
  ],

  stats: [
    { value: '3.6+', label: 'Years of Experience' },
    { value: '8+', label: 'Enterprise Projects' },
    { value: '3', label: 'Organizations' },
    { value: '100k+', label: 'Users Served' }
  ] as Stat[],

  companies: [
    { name: 'Care Analytic', logo: 'CA' },
    { name: 'NSEIT', logo: 'NSE' },
    { name: 'LTM', logo: 'LTM' }
  ] as Company[],

  experiences: [
    {
      company: 'Care Analytic and Advisory Pvt Ltd',
      role: 'Senior Angular Developer',
      period: '2022 - Present',
      description: [
        'Led development of digital lending platform serving 100K+ users',
        'Architected scalable Angular application with modular components',
        'Integrated secure payment gateways and banking APIs',
        'Optimized application performance by 40%'
      ],
      technologies: ['Angular 16+', 'RxJS', 'TypeScript', 'Angular Material', 'REST APIs']
    },
    {
      company: 'NSEIT',
      role: 'Angular Developer',
      period: '2021 - 2022',
      description: [
        'Developed IPO workflow management system for stock exchanges',
        'Built real-time dashboards with WebSocket integration',
        'Implemented role-based authentication and authorization',
        'Collaborated with backend team on microservices architecture'
      ],
      technologies: ['Angular 14', 'NgRx', 'SCSS', 'WebSocket', 'Docker']
    },
    {
      company: 'LTM',
      role: 'Junior Angular Developer',
      period: '2020 - 2021',
      description: [
        'Contributed to loan management system for banking clients',
        'Created reusable UI components library',
        'Implemented responsive design for all device sizes',
        'Wrote comprehensive unit and integration tests'
      ],
      technologies: ['Angular 12', 'TypeScript', 'Bootstrap', 'Jasmine']
    }
  ] as Experience[],

  expertise: [
    {
      icon: '🏗️',
      title: 'Enterprise Angular Development',
      description: 'Architecting and building production-grade Angular applications at scale'
    },
    {
      icon: '📐',
      title: 'Scalable UI Architecture',
      description: 'Designing modular, maintainable component architectures for large applications'
    },
    {
      icon: '🔌',
      title: 'REST API Integration',
      description: 'Integrating secure REST APIs and microservices for enterprise systems'
    },
    {
      icon: '🚀',
      title: 'Performance Optimization',
      description: 'Improving application load times, runtime performance, and user experience'
    },
    {
      icon: '🔐',
      title: 'Secure Authentication Systems',
      description: 'Implementing JWT, OAuth, and role-based access control (RBAC) systems'
    },
    {
      icon: '📊',
      title: 'Dashboard Engineering',
      description: 'Building data-rich, real-time dashboards for business intelligence'
    }
  ] as Expertise[]
};
