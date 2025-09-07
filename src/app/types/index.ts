// Component Props
export interface ButtonProps {
    children: React.ReactNode
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
    size?: 'small' | 'medium' | 'large'
    isLoading?: boolean
    disabled?: boolean
    icon?: React.ReactNode
    onClick?: () => void
    className?: string
  }
  
  export interface CardProps {
    children: React.ReactNode
    className?: string
    variant?: 'default' | 'glass' | 'bordered'
    padding?: 'small' | 'medium' | 'large'
  }
  
  // Project related types
  export interface Project {
    id: string
    title: string
    description: string
    longDescription?: string
    image: string
    images?: string[]
    technologies: Technology[]
    category: ProjectCategory
    status: ProjectStatus
    links: ProjectLinks
    features: string[]
    challenges?: string[]
    solutions?: string[]
    createdAt: Date
    updatedAt: Date
  }
  
  export interface Technology {
    name: string
    icon?: string
    category: TechCategory
    color?: string
  }
  
  export interface ProjectLinks {
    live?: string
    github?: string
    demo?: string
    documentation?: string
  }
  
  export type ProjectCategory = 
    | 'defi' 
    | 'nft' 
    | 'dao' 
    | 'dapp' 
    | 'infrastructure' 
    | 'tooling' 
    | 'web3-games'
    | 'frontend'
    | 'backend'
    | 'fullstack'
  
  export type ProjectStatus = 
    | 'completed' 
    | 'in-progress' 
    | 'planning' 
    | 'archived'
  
  export type TechCategory = 
    | 'blockchain' 
    | 'frontend' 
    | 'backend' 
    | 'database' 
    | 'cloud' 
    | 'tools' 
    | 'language'
  
  // Experience and Skills
  export interface Experience {
    id: string
    company: string
    position: string
    startDate: Date
    endDate?: Date
    description: string
    responsibilities: string[]
    technologies: Technology[]
    location: string
    type: 'full-time' | 'part-time' | 'contract' | 'freelance'
  }
  
  export interface Skill {
    name: string
    level: SkillLevel
    category: SkillCategory
    years: number
    icon?: string
  }
  
  export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert'
  export type SkillCategory = 
    | 'blockchain' 
    | 'frontend' 
    | 'backend' 
    | 'database' 
    | 'cloud' 
    | 'tools'
  
  // Blog and Content
  export interface BlogPost {
    id: string
    title: string
    slug: string
    excerpt: string
    content: string
    image?: string
    tags: string[]
    category: string
    published: boolean
    publishedAt?: Date
    createdAt: Date
    updatedAt: Date
    readTime: number
  }
  
  // Contact and Social
  export interface ContactInfo {
    email: string
    phone?: string
    location: string
    timezone: string
    availability: 'available' | 'busy' | 'unavailable'
  }
  
  export interface SocialLink {
    platform: SocialPlatform
    url: string
    username: string
    icon: React.ReactNode
  }
  
  export type SocialPlatform = 
    | 'github' 
    | 'linkedin' 
    | 'twitter' 
    | 'discord' 
    | 'telegram' 
    | 'email'
  
  // Form Types
  export interface ContactFormData {
    name: string
    email: string
    subject: string
    message: string
  }
  
  export interface NewsletterFormData {
    email: string
    name?: string
  }
  
  // API Response Types
  export interface ApiResponse<T = any> {
    success: boolean
    data?: T
    error?: string
    message?: string
  }
  
  export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: {
      page: number
      limit: number
      total: number
      pages: number
    }
  }
  
  // Theme and UI
  export type Theme = 'light' | 'dark'
  
  export interface AnimationVariant {
    initial: any
    animate: any
    exit?: any
    hover?: any
    tap?: any
  }
  
  // Portfolio Configuration
  export interface PortfolioConfig {
    personal: PersonalInfo
    contact: ContactInfo
    social: SocialLink[]
    seo: SEOConfig
    features: FeatureFlags
  }
  
  export interface PersonalInfo {
    name: string
    title: string
    bio: string
    avatar: string
    resume: string
    location: string
    email: string
  }
  
  export interface SEOConfig {
    title: string
    description: string
    keywords: string[]
    author: string
    siteUrl: string
    image: string
  }
  
  export interface FeatureFlags {
    blog: boolean
    projects: boolean
    experience: boolean
    skills: boolean
    contact: boolean
    newsletter: boolean
    analytics: boolean
    darkMode: boolean
  }
  
  // Blockchain specific types
  export interface BlockchainNetwork {
    name: string
    chainId: number
    symbol: string
    rpcUrl: string
    blockExplorer: string
    testnet?: boolean
  }
  
  export interface SmartContract {
    address: string
    network: BlockchainNetwork
    abi?: any[]
    verified?: boolean
  }
  
  export interface Web3Project extends Project {
    contracts?: SmartContract[]
    networks: BlockchainNetwork[]
    tokenomics?: Tokenomics
  }
  
  export interface Tokenomics {
    totalSupply: string
    symbol: string
    decimals: number
    distribution: TokenDistribution[]
  }
  
  export interface TokenDistribution {
    category: string
    percentage: number
    amount: string
    description: string
  }