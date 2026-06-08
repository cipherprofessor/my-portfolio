/**
 * Tech Stack Data
 * Isometric visualization data structure
 */

export interface TechCategory {
  id: string
  label: string
  color: string
  technologies: string[]
  description: string
}

export interface TechStackData {
  categories: TechCategory[]
}

/**
 * Tech stack organized by categories
 * Data sourced from skills.json and expanded for visualization
 */
export const techStackData: TechStackData = {
  categories: [
    {
      id: 'frontend',
      label: 'Frontend',
      color: '#06b6d4', // Cyan
      description: 'User interface and experience development',
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Framer Motion',
        'React Three Fiber',
        'SCSS',
        'HTML5',
      ],
    },
    {
      id: 'backend',
      label: 'Backend',
      color: '#10b981', // Emerald
      description: 'Server-side development and APIs',
      technologies: [
        'Go',
        'Node.js',
        'Express',
        'Fiber',
        'REST APIs',
        'GraphQL',
        'WebSockets',
        'gRPC',
      ],
    },
    {
      id: 'blockchain',
      label: 'Blockchain',
      color: '#a855f7', // Purple
      description: 'Web3 and smart contract development',
      technologies: [
        'Solidity',
        'Ethereum',
        'Web3.js',
        'Ethers.js',
        'Hardhat',
        'MetaMask',
        'IPFS',
        'DeFi',
      ],
    },
    {
      id: 'database',
      label: 'Database',
      color: '#3b82f6', // Blue
      description: 'Data management and optimization',
      technologies: [
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'Supabase',
        'Prisma',
        'SQL',
        'NoSQL',
        'RLS',
      ],
    },
    {
      id: 'devops',
      label: 'DevOps',
      color: '#f97316', // Orange
      description: 'Infrastructure and deployment',
      technologies: [
        'Docker',
        'Kubernetes',
        'AWS',
        'GitHub Actions',
        'Nginx',
        'Linux',
        'CI/CD',
        'Terraform',
      ],
    },
    {
      id: 'tools',
      label: 'Tools',
      color: '#8b5cf6', // Violet
      description: 'Development tools and utilities',
      technologies: [
        'Git',
        'GitHub',
        'VS Code',
        'Figma',
        'Postman',
        'Terminal',
        'ESLint',
        'Prettier',
      ],
    },
  ],
}

/**
 * Get category by ID
 */
export function getCategoryById(id: string): TechCategory | undefined {
  return techStackData.categories.find((cat) => cat.id === id)
}

/**
 * Get all technologies as a flat array
 */
export function getAllTechnologies(): string[] {
  return techStackData.categories.flatMap((cat) => cat.technologies)
}

/**
 * Get technologies by category
 */
export function getTechnologiesByCategory(categoryId: string): string[] {
  const category = getCategoryById(categoryId)
  return category?.technologies || []
}
