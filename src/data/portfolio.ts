/**
 * Portfolio Data - Complete Content in One File
 *
 * This file contains all the data for your portfolio including:
 * - Personal information
 * - Hero section content
 * - Projects
 * - Skills & Technologies
 * - Experience
 * - Testimonials
 * - Contact information
 * - Social links
 *
 * Edit this file to update any content across your portfolio.
 */

// ============================================================================
// PERSONAL INFORMATION
// ============================================================================

export const personalInfo = {
  name: {
    first: 'Mohsin',
    middle: 'Manzoor',
    last: 'Bhat',
    full: 'Mohsin Manzoor Bhat',
  },
  title: 'Full-Stack Developer & Blockchain Architect',
  tagline: 'Architecting the decentralized future',
  email: 'hello@mohsinbhat.com', // Update with your actual email
  phone: '+1 (555) 123-4567', // Update with your actual phone
  location: {
    city: 'Your City',
    country: 'Your Country',
    timezone: 'UTC+0',
  },
  availability: 'Open to opportunities',
  resumeUrl: '/resume.pdf',
}

// ============================================================================
// HERO SECTION
// ============================================================================

export const heroContent = {
  greeting: '[1/4]',
  name: {
    line1: 'MOHSIN',
    line2: 'MANZOOR',
    line3: 'BHAT',
  },
  title: 'Full-Stack Developer & Blockchain Architect',
  description: 'Architecting the decentralized future with Web3 technologies, smart contracts, and cutting-edge DeFi solutions. Transforming complex blockchain challenges into elegant, scalable applications.',

  stats: [
    {
      number: '50+',
      label: 'PROJECTS',
      description: 'Successfully delivered blockchain and Web3 applications with proven impact',
    },
    {
      number: '15+',
      label: 'TECHNOLOGIES',
      description: 'Mastered modern tech stack including Solidity, React, Node.js, and more',
    },
    {
      number: '5+',
      label: 'YEARS EXP',
      description: 'Building scalable solutions and architecting decentralized systems',
    },
  ],

  cta: {
    primary: {
      text: 'View Projects',
      href: '/projects',
    },
    secondary: {
      text: 'Contact Me',
      href: '/contact',
    },
  },

  bottomText: 'WEB3 DEV',
  scrollText: 'Explore',
}

// ============================================================================
// SOCIAL LINKS
// ============================================================================

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: 'linkedin',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/yourusername',
    icon: 'twitter',
  },
  {
    name: 'Email',
    url: 'mailto:hello@mohsinbhat.com',
    icon: 'mail',
  },
]

// ============================================================================
// SKILLS & TECHNOLOGIES
// ============================================================================

export const skills = {
  categories: [
    {
      id: 'blockchain',
      name: 'Blockchain & Web3',
      icon: '⛓️',
      color: '#a855f7',
      technologies: [
        { name: 'Solidity', level: 95, yearsOfExperience: 5 },
        { name: 'Ethereum', level: 95, yearsOfExperience: 5 },
        { name: 'Web3.js', level: 90, yearsOfExperience: 5 },
        { name: 'Ethers.js', level: 90, yearsOfExperience: 4 },
        { name: 'Hardhat', level: 90, yearsOfExperience: 4 },
        { name: 'Truffle', level: 85, yearsOfExperience: 4 },
        { name: 'OpenZeppelin', level: 90, yearsOfExperience: 4 },
        { name: 'IPFS', level: 85, yearsOfExperience: 3 },
        { name: 'The Graph', level: 80, yearsOfExperience: 3 },
        { name: 'Chainlink', level: 80, yearsOfExperience: 3 },
      ],
    },
    {
      id: 'frontend',
      name: 'Frontend Development',
      icon: '🎨',
      color: '#06b6d4',
      technologies: [
        { name: 'React', level: 95, yearsOfExperience: 5 },
        { name: 'Next.js', level: 95, yearsOfExperience: 5 },
        { name: 'TypeScript', level: 95, yearsOfExperience: 5 },
        { name: 'JavaScript', level: 98, yearsOfExperience: 6 },
        { name: 'Tailwind CSS', level: 90, yearsOfExperience: 4 },
        { name: 'Framer Motion', level: 85, yearsOfExperience: 3 },
        { name: 'React Three Fiber', level: 80, yearsOfExperience: 2 },
        { name: 'Redux', level: 85, yearsOfExperience: 4 },
        { name: 'HTML5', level: 98, yearsOfExperience: 6 },
        { name: 'CSS3/SCSS', level: 95, yearsOfExperience: 6 },
      ],
    },
    {
      id: 'backend',
      name: 'Backend Development',
      icon: '⚙️',
      color: '#10b981',
      technologies: [
        { name: 'Node.js', level: 95, yearsOfExperience: 5 },
        { name: 'Go', level: 85, yearsOfExperience: 3 },
        { name: 'Express.js', level: 90, yearsOfExperience: 5 },
        { name: 'Fiber (Go)', level: 85, yearsOfExperience: 3 },
        { name: 'GraphQL', level: 85, yearsOfExperience: 4 },
        { name: 'REST APIs', level: 95, yearsOfExperience: 5 },
        { name: 'WebSockets', level: 85, yearsOfExperience: 4 },
        { name: 'gRPC', level: 75, yearsOfExperience: 2 },
      ],
    },
    {
      id: 'database',
      name: 'Database & Storage',
      icon: '🗄️',
      color: '#3b82f6',
      technologies: [
        { name: 'PostgreSQL', level: 90, yearsOfExperience: 5 },
        { name: 'MongoDB', level: 90, yearsOfExperience: 5 },
        { name: 'Redis', level: 85, yearsOfExperience: 4 },
        { name: 'Supabase', level: 85, yearsOfExperience: 3 },
        { name: 'Prisma', level: 85, yearsOfExperience: 3 },
        { name: 'SQL', level: 95, yearsOfExperience: 5 },
        { name: 'NoSQL', level: 90, yearsOfExperience: 5 },
      ],
    },
    {
      id: 'devops',
      name: 'DevOps & Infrastructure',
      icon: '🚀',
      color: '#f97316',
      technologies: [
        { name: 'Docker', level: 90, yearsOfExperience: 5 },
        { name: 'Kubernetes', level: 80, yearsOfExperience: 3 },
        { name: 'AWS', level: 85, yearsOfExperience: 4 },
        { name: 'GitHub Actions', level: 90, yearsOfExperience: 4 },
        { name: 'Nginx', level: 85, yearsOfExperience: 4 },
        { name: 'Linux', level: 90, yearsOfExperience: 5 },
        { name: 'CI/CD', level: 90, yearsOfExperience: 4 },
        { name: 'Terraform', level: 75, yearsOfExperience: 2 },
      ],
    },
    {
      id: 'tools',
      name: 'Tools & Platforms',
      icon: '🛠️',
      color: '#8b5cf6',
      technologies: [
        { name: 'Git', level: 95, yearsOfExperience: 6 },
        { name: 'GitHub', level: 95, yearsOfExperience: 6 },
        { name: 'VS Code', level: 98, yearsOfExperience: 6 },
        { name: 'Figma', level: 80, yearsOfExperience: 4 },
        { name: 'Postman', level: 90, yearsOfExperience: 5 },
        { name: 'Terminal', level: 95, yearsOfExperience: 6 },
        { name: 'ESLint', level: 90, yearsOfExperience: 4 },
        { name: 'Prettier', level: 90, yearsOfExperience: 4 },
      ],
    },
  ],
}

// ============================================================================
// PROJECTS
// ============================================================================

export const projects = [
  {
    id: 'defi-lending-platform',
    title: 'DeFi Lending Platform',
    slug: 'defi-lending-platform',
    category: 'DeFi',
    featured: true,
    status: 'live',

    description: 'A decentralized lending and borrowing platform enabling users to earn interest on crypto deposits and take out collateralized loans.',

    longDescription: `Built a comprehensive DeFi lending protocol with automated interest rate calculations, liquidation mechanisms, and governance features. The platform supports multiple collateral types and implements advanced risk management strategies.`,

    technologies: ['Solidity', 'React', 'Hardhat', 'Ethers.js', 'The Graph', 'IPFS'],

    links: {
      live: 'https://example.com',
      github: 'https://github.com/yourusername/defi-lending',
      demo: 'https://demo.example.com',
    },

    images: {
      thumbnail: '/projects/defi-lending/thumbnail.jpg',
      screenshots: [
        '/projects/defi-lending/screenshot-1.jpg',
        '/projects/defi-lending/screenshot-2.jpg',
        '/projects/defi-lending/screenshot-3.jpg',
      ],
    },

    stats: {
      tvl: '$2.5M',
      users: '5,000+',
      transactions: '50,000+',
    },

    highlights: [
      'Smart contract architecture for lending/borrowing',
      'Automated liquidation system',
      'Interest rate optimization algorithm',
      'Multi-collateral support',
      'Governance token integration',
    ],

    challenges: 'Implementing secure liquidation mechanisms and optimizing gas costs for complex DeFi operations.',
    solution: 'Developed a multi-signature liquidation system with gas optimization strategies, reducing transaction costs by 40%.',

    date: {
      start: '2023-06',
      end: '2024-01',
      display: 'June 2023 - January 2024',
    },

    team: 'Solo Developer',
    role: 'Lead Blockchain Architect',
  },

  {
    id: 'nft-marketplace',
    title: 'NFT Marketplace',
    slug: 'nft-marketplace',
    category: 'NFT',
    featured: true,
    status: 'live',

    description: 'A full-featured NFT marketplace with minting, trading, and auction capabilities.',

    longDescription: `Created an NFT marketplace supporting ERC-721 and ERC-1155 standards with features including lazy minting, royalty management, and advanced search/filtering capabilities.`,

    technologies: ['Solidity', 'Next.js', 'TypeScript', 'Web3.js', 'IPFS', 'PostgreSQL'],

    links: {
      live: 'https://nft-example.com',
      github: 'https://github.com/yourusername/nft-marketplace',
    },

    images: {
      thumbnail: '/projects/nft-marketplace/thumbnail.jpg',
      screenshots: [
        '/projects/nft-marketplace/screenshot-1.jpg',
        '/projects/nft-marketplace/screenshot-2.jpg',
      ],
    },

    stats: {
      volume: '$1.2M',
      nfts: '10,000+',
      creators: '500+',
    },

    highlights: [
      'Lazy minting for gas optimization',
      'Royalty payment automation',
      'Advanced search and filtering',
      'Auction system with bidding',
      'IPFS integration for metadata',
    ],

    date: {
      start: '2023-01',
      end: '2023-05',
      display: 'January 2023 - May 2023',
    },

    team: 'Team of 3',
    role: 'Technical Lead & Smart Contract Developer',
  },

  {
    id: 'dao-governance',
    title: 'DAO Governance Platform',
    slug: 'dao-governance',
    category: 'DAO',
    featured: true,
    status: 'live',

    description: 'Decentralized autonomous organization platform with on-chain voting and proposal management.',

    longDescription: `Developed a complete DAO governance system with quadratic voting, delegation, and treasury management. Implemented advanced voting mechanisms and proposal execution systems.`,

    technologies: ['Solidity', 'React', 'Hardhat', 'The Graph', 'IPFS', 'Snapshot'],

    links: {
      live: 'https://dao-example.com',
      github: 'https://github.com/yourusername/dao-platform',
    },

    images: {
      thumbnail: '/projects/dao/thumbnail.jpg',
      screenshots: ['/projects/dao/screenshot-1.jpg'],
    },

    stats: {
      members: '2,000+',
      proposals: '150+',
      votes: '10,000+',
    },

    highlights: [
      'Quadratic voting implementation',
      'Delegation system',
      'On-chain proposal execution',
      'Treasury management',
      'Multi-signature support',
    ],

    date: {
      start: '2022-09',
      end: '2022-12',
      display: 'September 2022 - December 2022',
    },

    team: 'Team of 4',
    role: 'Blockchain Architect',
  },

  // Add more projects...
]

// ============================================================================
// EXPERIENCE
// ============================================================================

export const experience = [
  {
    id: 'senior-blockchain-dev',
    company: 'Your Company Name',
    position: 'Senior Blockchain Developer',
    location: 'Remote',
    type: 'Full-time',

    period: {
      start: '2022-01',
      end: 'present',
      display: 'January 2022 - Present',
    },

    description: 'Leading blockchain development initiatives and architecting decentralized applications.',

    responsibilities: [
      'Architected and deployed 10+ smart contracts managing $5M+ in TVL',
      'Led development of DeFi protocols with advanced tokenomics',
      'Implemented security best practices and conducted code audits',
      'Mentored junior developers on blockchain development',
      'Optimized gas costs reducing transaction fees by 40%',
    ],

    technologies: ['Solidity', 'Hardhat', 'React', 'Web3.js', 'AWS'],

    achievements: [
      'Successfully launched 3 DeFi protocols',
      'Zero security incidents across all deployed contracts',
      'Reduced deployment costs by 60% through optimization',
    ],
  },

  {
    id: 'full-stack-dev',
    company: 'Previous Company',
    position: 'Full-Stack Developer',
    location: 'Remote',
    type: 'Full-time',

    period: {
      start: '2020-06',
      end: '2021-12',
      display: 'June 2020 - December 2021',
    },

    description: 'Developed full-stack applications with focus on Web3 integration.',

    responsibilities: [
      'Built scalable web applications using React and Node.js',
      'Integrated blockchain features into existing platforms',
      'Designed and implemented RESTful APIs',
      'Collaborated with cross-functional teams',
      'Implemented CI/CD pipelines',
    ],

    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],

    achievements: [
      'Delivered 15+ projects on time and within budget',
      'Improved application performance by 50%',
      'Led migration to microservices architecture',
    ],
  },

  // Add more experience...
]

// ============================================================================
// EDUCATION
// ============================================================================

export const education = [
  {
    id: 'degree-1',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Your University',
    location: 'City, Country',

    period: {
      start: '2015-09',
      end: '2019-05',
      display: '2015 - 2019',
    },

    grade: '3.8/4.0 GPA',

    highlights: [
      'Specialized in Distributed Systems and Cryptography',
      'Dean\'s List for 6 semesters',
      'Led university blockchain club',
    ],
  },
]

// ============================================================================
// CERTIFICATIONS
// ============================================================================

export const certifications = [
  {
    id: 'cert-1',
    name: 'Certified Blockchain Developer',
    issuer: 'Blockchain Council',
    date: '2022-08',
    credentialId: 'BC123456',
    link: 'https://example.com/verify',
  },
  {
    id: 'cert-2',
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2021-11',
    credentialId: 'AWS789012',
    link: 'https://aws.amazon.com/verify',
  },
  // Add more certifications...
]

// ============================================================================
// TESTIMONIALS
// ============================================================================

export const testimonials = {
  stats: {
    happyClients: 50,
    projectsCompleted: 75,
    averageRating: 4.9,
    yearsOfExperience: 5,
  },

  reviews: [
    {
      id: 'testimonial-1',
      clientName: 'Sarah Johnson',
      role: 'CEO',
      company: 'DeFi Innovations',
      avatar: '/avatars/sarah-johnson.jpg',
      rating: 5,
      quote: 'Exceptional blockchain developer who delivered our DeFi platform ahead of schedule. His expertise in Solidity and smart contract security is unmatched.',
      date: '2024-01',
      projectId: 'defi-lending-platform',
      featured: true,
    },
    {
      id: 'testimonial-2',
      clientName: 'Raj Patel',
      role: 'CTO',
      company: 'NFT Studio',
      avatar: '/avatars/raj-patel.jpg',
      rating: 5,
      quote: 'Mohsin\'s work on our NFT marketplace was outstanding. Clean code, excellent documentation, and delivered exactly what we needed.',
      date: '2023-06',
      projectId: 'nft-marketplace',
      featured: true,
    },
    {
      id: 'testimonial-3',
      clientName: 'Emily Chen',
      role: 'Product Manager',
      company: 'Crypto Solutions',
      avatar: '/avatars/emily-chen.jpg',
      rating: 5,
      quote: 'Professional, communicative, and technically brilliant. Mohsin transformed our complex requirements into elegant blockchain solutions.',
      date: '2023-03',
      projectId: 'dao-governance',
      featured: true,
    },
  ],
}

// ============================================================================
// ABOUT ME
// ============================================================================

export const about = {
  intro: `I'm a passionate Full-Stack Developer and Blockchain Architect with 5+ years of experience building decentralized applications and smart contracts. I specialize in creating secure, scalable Web3 solutions that push the boundaries of what's possible with blockchain technology.`,

  story: `My journey into blockchain began in 2019 when I discovered Ethereum and the potential of smart contracts. Since then, I've dedicated myself to mastering the entire Web3 stack, from Solidity development to front-end dApp integration. I've successfully delivered 50+ blockchain projects, managing over $10M in total value locked (TVL) across various DeFi protocols.`,

  expertise: [
    'Smart Contract Development & Security',
    'DeFi Protocol Architecture',
    'NFT & Token Standards (ERC-20, ERC-721, ERC-1155)',
    'DAO Governance Systems',
    'Full-Stack dApp Development',
    'Gas Optimization & Best Practices',
    'Security Auditing',
    'Technical Architecture & System Design',
  ],

  interests: [
    'Decentralized Finance (DeFi)',
    'Zero-Knowledge Proofs',
    'Layer 2 Scaling Solutions',
    'Cross-Chain Interoperability',
    'Blockchain Security',
    'Open Source Development',
  ],

  philosophy: `I believe in building blockchain solutions that are not just technically sound, but also user-friendly and accessible. My approach combines rigorous security practices with elegant design to create products that users love and trust.`,
}

// ============================================================================
// SERVICES
// ============================================================================

export const services = [
  {
    id: 'smart-contract-dev',
    title: 'Smart Contract Development',
    icon: '📝',
    description: 'Custom smart contract development for DeFi, NFTs, DAOs, and more.',
    features: [
      'ERC-20/721/1155 token standards',
      'DeFi protocols (lending, staking, DEX)',
      'DAO governance systems',
      'Security-first development',
      'Gas optimization',
    ],
    pricing: 'Starting at $5,000',
  },
  {
    id: 'dapp-development',
    title: 'dApp Development',
    icon: '💻',
    description: 'Full-stack decentralized application development with modern frameworks.',
    features: [
      'React/Next.js front-end',
      'Web3 wallet integration',
      'Smart contract interaction',
      'Responsive design',
      'Real-time updates',
    ],
    pricing: 'Starting at $10,000',
  },
  {
    id: 'audit-consulting',
    title: 'Audit & Consulting',
    icon: '🔍',
    description: 'Security audits and technical consulting for blockchain projects.',
    features: [
      'Smart contract security audit',
      'Architecture review',
      'Gas optimization analysis',
      'Best practices implementation',
      'Technical documentation',
    ],
    pricing: 'Starting at $3,000',
  },
]

// ============================================================================
// BLOG/ARTICLES (if you have a blog)
// ============================================================================

export const recentArticles = [
  {
    id: 'multi-tenant-saas-postgresql-rls',
    title: 'Building Multi-Tenant SaaS with PostgreSQL RLS',
    slug: 'multi-tenant-saas-postgresql-rls',
    excerpt: 'Learn how to implement secure multi-tenancy using PostgreSQL Row Level Security.',
    category: 'Backend',
    readTime: '8 min',
    publishedDate: '2024-01-15',
    tags: ['PostgreSQL', 'Security', 'SaaS'],
  },
  {
    id: 'jwt-authentication-rs256-go',
    title: 'JWT Authentication with RS256 in Go',
    slug: 'jwt-authentication-rs256-go',
    excerpt: 'Implementing secure JWT authentication using RS256 algorithm in Go applications.',
    category: 'Security',
    readTime: '10 min',
    publishedDate: '2024-01-10',
    tags: ['Go', 'JWT', 'Authentication'],
  },
  // Add more articles...
]

// ============================================================================
// CONTACT INFORMATION
// ============================================================================

export const contact = {
  title: 'Let\'s Build Something Amazing',
  description: 'Whether you have a project in mind or just want to chat about blockchain technology, I\'d love to hear from you.',

  email: 'hello@mohsinbhat.com',
  phone: '+1 (555) 123-4567',

  availability: {
    status: 'Available for freelance',
    responseTime: 'Within 24 hours',
    preferredContact: 'email',
  },

  workingHours: {
    timezone: 'UTC+0',
    hours: '9 AM - 6 PM',
    days: 'Monday - Friday',
  },

  interests: [
    'DeFi Projects',
    'NFT Platforms',
    'DAO Development',
    'Smart Contract Audits',
    'Full-Stack dApps',
    'Consulting & Architecture',
  ],
}

// ============================================================================
// SEO & METADATA
// ============================================================================

export const seo = {
  title: 'Mohsin Manzoor Bhat - Full-Stack Developer & Blockchain Architect',
  description: 'Experienced blockchain developer specializing in smart contracts, DeFi, and Web3 applications. 5+ years building decentralized solutions.',
  keywords: [
    'blockchain developer',
    'solidity developer',
    'web3 developer',
    'smart contract developer',
    'defi developer',
    'ethereum developer',
    'full-stack developer',
    'react developer',
    'nextjs developer',
  ],
  ogImage: '/og-image.jpg',
  twitterHandle: '@yourusername',
}

// ============================================================================
// SITE CONFIGURATION
// ============================================================================

export const siteConfig = {
  name: 'Mohsin Bhat Portfolio',
  domain: 'mohsinbhat.com', // Update with your actual domain
  url: 'https://mohsinbhat.com', // Update with your actual URL

  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
    email: 'hello@mohsinbhat.com',
  },

  analytics: {
    googleAnalyticsId: 'G-XXXXXXXXXX', // Add your GA ID
    plausibleDomain: '', // If using Plausible
  },

  features: {
    blog: true,
    projects: true,
    testimonials: true,
    contact: true,
    newsletter: false,
  },
}

// ============================================================================
// NAVIGATION
// ============================================================================

export const navigation = {
  main: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Skills', href: '/skills' },
    { label: 'Experience', href: '/experience' },
    { label: 'Contact', href: '/contact' },
  ],

  footer: [
    { label: 'Blog', href: '/blog' },
    { label: 'Uses', href: '/uses' },
    { label: 'Now', href: '/now' },
    { label: 'Privacy', href: '/privacy' },
  ],
}

// ============================================================================
// FEATURED WORK (for homepage)
// ============================================================================

export const featuredWork = {
  title: 'Featured Projects',
  description: 'A selection of my best work in blockchain and Web3 development.',
  projects: projects.filter(p => p.featured).slice(0, 3),
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get all projects
 */
export function getAllProjects() {
  return projects
}

/**
 * Get featured projects
 */
export function getFeaturedProjects() {
  return projects.filter(p => p.featured)
}

/**
 * Get project by slug
 */
export function getProjectBySlug(slug: string) {
  return projects.find(p => p.slug === slug)
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string) {
  return projects.filter(p => p.category === category)
}

/**
 * Get all skill categories
 */
export function getAllSkills() {
  return skills.categories
}

/**
 * Get skills by category ID
 */
export function getSkillsByCategory(categoryId: string) {
  return skills.categories.find(c => c.id === categoryId)
}

/**
 * Get all technologies as flat array
 */
export function getAllTechnologies() {
  return skills.categories.flatMap(c => c.technologies.map(t => t.name))
}

/**
 * Get featured testimonials
 */
export function getFeaturedTestimonials() {
  return testimonials.reviews.filter(t => t.featured)
}

/**
 * Get testimonial by ID
 */
export function getTestimonialById(id: string) {
  return testimonials.reviews.find(t => t.id === id)
}

/**
 * Get current experience (where end = 'present')
 */
export function getCurrentExperience() {
  return experience.filter(e => e.period.end === 'present')
}

/**
 * Get total years of experience
 */
export function getTotalYearsOfExperience() {
  return heroContent.stats.find(s => s.label === 'YEARS EXP')?.number || '5+'
}

// ============================================================================
// EXPORT ALL
// ============================================================================

export default {
  personalInfo,
  heroContent,
  socialLinks,
  skills,
  projects,
  experience,
  education,
  certifications,
  testimonials,
  about,
  services,
  recentArticles,
  contact,
  seo,
  siteConfig,
  navigation,
  featuredWork,
}
