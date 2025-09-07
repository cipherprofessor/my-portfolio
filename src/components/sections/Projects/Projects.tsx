'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Play, Filter } from 'lucide-react'
import Button from '@/components/ui/Button/Button'

import styles from './Projects.module.scss'
import { staggerContainer, fadeInUp, scaleIn } from '@/lib/animation'

interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  category: 'defi' | 'nft' | 'dapp' | 'web3-tools' | 'traditional'
  links: {
    live?: string
    github?: string
    demo?: string
  }
  featured: boolean
}

const projects: Project[] = [
  {
    id: 1,
    title: 'DeFiSwap Protocol',
    description: 'A decentralized exchange protocol with automated market making and yield farming capabilities.',
    longDescription: 'Built a complete DeFi ecosystem featuring AMM, liquidity pools, and farming rewards. Implemented advanced tokenomics and security measures.',
    image: '/images/projects/defiswap.jpg',
    technologies: ['Solidity', 'React', 'Web3.js', 'Hardhat', 'IPFS', 'The Graph'],
    category: 'defi',
    links: {
      live: 'https://defiswap-demo.com',
      github: 'https://github.com/yourname/defiswap',
      demo: 'https://demo.defiswap.com'
    },
    featured: true
  },
  {
    id: 2,
    title: 'NFT Marketplace',
    description: 'A full-featured NFT marketplace with minting, trading, and auction functionality.',
    longDescription: 'Complete NFT ecosystem with lazy minting, royalties, collections, and advanced filtering. Gas-optimized smart contracts.',
    image: '/images/projects/nft-marketplace.jpg',
    technologies: ['Solidity', 'Next.js', 'Ethers.js', 'MongoDB', 'Pinata', 'Stripe'],
    category: 'nft',
    links: {
      live: 'https://nft-marketplace-demo.com',
      github: 'https://github.com/yourname/nft-marketplace'
    },
    featured: true
  },
  {
    id: 3,
    title: 'DAO Governance Platform',
    description: 'Decentralized governance platform enabling community-driven decision making.',
    longDescription: 'Built a comprehensive DAO platform with proposal creation, voting mechanisms, and treasury management.',
    image: '/images/projects/dao-platform.jpg',
    technologies: ['Solidity', 'React', 'TypeScript', 'GraphQL', 'Aragon', 'Snapshot'],
    category: 'dapp',
    links: {
      live: 'https://dao-platform-demo.com',
      github: 'https://github.com/yourname/dao-platform'
    },
    featured: false
  },
  {
    id: 4,
    title: 'Web3 Analytics Dashboard',
    description: 'Real-time analytics dashboard for tracking DeFi protocols and token metrics.',
    longDescription: 'Comprehensive analytics platform aggregating data from multiple blockchains with real-time updates and custom alerts.',
    image: '/images/projects/analytics.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'WebSockets', 'Chart.js'],
    category: 'web3-tools',
    links: {
      live: 'https://web3-analytics-demo.com',
      github: 'https://github.com/yourname/web3-analytics'
    },
    featured: true
  },
  {
    id: 5,
    title: 'Multi-chain Bridge',
    description: 'Cross-chain bridge enabling asset transfers between different blockchain networks.',
    longDescription: 'Secure cross-chain infrastructure supporting multiple networks with optimized gas costs and fast finality.',
    image: '/images/projects/bridge.jpg',
    technologies: ['Solidity', 'Go', 'React', 'Cosmos SDK', 'LayerZero', 'Chainlink'],
    category: 'defi',
    links: {
      github: 'https://github.com/yourname/multi-chain-bridge',
      demo: 'https://bridge-demo.com'
    },
    featured: false
  },
  {
    id: 6,
    title: 'Portfolio Website',
    description: 'Modern portfolio website built with Next.js, featuring Web3 design elements.',
    longDescription: 'Fully responsive portfolio with dark/light themes, smooth animations, and integrated contact form.',
    image: '/images/projects/portfolio.jpg',
    technologies: ['Next.js', 'TypeScript', 'SCSS', 'Framer Motion', 'Nodemailer'],
    category: 'traditional',
    links: {
      live: 'https://yourportfolio.com',
      github: 'https://github.com/yourname/portfolio'
    },
    featured: false
  }
]

const categories = [
  { key: 'all', label: 'All Projects' },
  { key: 'defi', label: 'DeFi' },
  { key: 'nft', label: 'NFT' },
  { key: 'dapp', label: 'dApps' },
  { key: 'web3-tools', label: 'Web3 Tools' },
  { key: 'traditional', label: 'Traditional' }
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  const featuredProjects = projects.filter(project => project.featured)

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <motion.div
          className={styles.content}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className={styles.header}>
            <motion.span className={styles.sectionNumber} variants={fadeInUp}>
              02.
            </motion.span>
            <motion.h2 className={styles.title} variants={fadeInUp}>
              Featured Projects
            </motion.h2>
            <motion.p className={styles.subtitle} variants={fadeInUp}>
              Here are some of my recent projects that showcase my skills in Web3 development,
              smart contract engineering, and full-stack application building.
            </motion.p>
          </div>

          {/* Featured Projects Grid */}
          <motion.div className={styles.featuredGrid} variants={fadeInUp}>
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className={styles.featuredCard}
                variants={scaleIn}
                custom={index}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className={styles.cardImage}>
                  <img src={project.image} alt={project.title} />
                  <div className={styles.cardOverlay}>
                    <div className={styles.overlayContent}>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className={styles.cardLinks}>
                        {project.links.live && (
                          <Button variant="primary" size="small" icon={<ExternalLink size={16} />}>
                            Live Demo
                          </Button>
                        )}
                        {project.links.github && (
                          <Button variant="outline" size="small" icon={<Github size={16} />}>
                            Code
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.cardCategory}>{project.category.toUpperCase()}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className={styles.cardTech}>
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <span key={techIndex} className={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className={styles.techMore}>
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* All Projects Section */}
          <motion.div className={styles.allProjects} variants={fadeInUp}>
            <div className={styles.projectsHeader}>
              <h3>All Projects</h3>
              <div className={styles.filters}>
                <Filter size={20} />
                <div className={styles.filterButtons}>
                  {categories.map((category) => (
                    <button
                      key={category.key}
                      className={`${styles.filterButton} ${
                        activeCategory === category.key ? styles.active : ''
                      }`}
                      onClick={() => setActiveCategory(category.key)}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                className={styles.projectsGrid}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    className={styles.projectCard}
                    variants={scaleIn}
                    custom={index}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className={styles.projectImage}>
                      <img src={project.image} alt={project.title} />
                      <div className={styles.projectOverlay}>
                        <Play size={48} />
                      </div>
                    </div>
                    <div className={styles.projectInfo}>
                      <div className={styles.projectHeader}>
                        <span className={styles.projectCategory}>
                          {project.category.replace('-', ' ').toUpperCase()}
                        </span>
                        <div className={styles.projectLinks}>
                          {project.links.github && (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Github size={20} />
                            </a>
                          )}
                          {project.links.live && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size={20} />
                            </a>
                          )}
                        </div>
                      </div>
                      <h4>{project.title}</h4>
                      <p>{project.description}</p>
                      <div className={styles.projectTech}>
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <span key={techIndex} className={styles.techChip}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.modalClose}
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
              
              <div className={styles.modalImage}>
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>
              
              <div className={styles.modalInfo}>
                <span className={styles.modalCategory}>
                  {selectedProject.category.replace('-', ' ').toUpperCase()}
                </span>
                <h3>{selectedProject.title}</h3>
                <p className={styles.modalDescription}>
                  {selectedProject.longDescription}
                </p>
                
                <div className={styles.modalTech}>
                  <h4>Technologies Used</h4>
                  <div className={styles.modalTechList}>
                    {selectedProject.technologies.map((tech, index) => (
                      <span key={index} className={styles.modalTechTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className={styles.modalActions}>
                  {selectedProject.links.live && (
                    <Button
                      variant="primary"
                      icon={<ExternalLink size={18} />}
                      onClick={() => window.open(selectedProject.links.live, '_blank')}
                    >
                      View Live
                    </Button>
                  )}
                  {selectedProject.links.github && (
                    <Button
                      variant="outline"
                      icon={<Github size={18} />}
                      onClick={() => window.open(selectedProject.links.github, '_blank')}
                    >
                      View Code
                    </Button>
                  )}
                  {selectedProject.links.demo && (
                    <Button
                      variant="secondary"
                      icon={<Play size={18} />}
                      onClick={() => window.open(selectedProject.links.demo, '_blank')}
                    >
                      Demo
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}