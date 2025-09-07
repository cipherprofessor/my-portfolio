'use client'

import { motion } from 'framer-motion'
import { Code, Zap, Shield, Globe, Award, TrendingUp } from 'lucide-react'

import styles from './About.module.scss'
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '@/lib/animation'

const skills = [
  {
    category: 'Blockchain',
    technologies: [
      'Solidity', 'Ethereum', 'Polygon', 'Hardhat', 'Web3.js', 'Ethers.js',
      'Smart Contracts', 'DeFi Protocols', 'NFT Development', 'IPFS'
    ]
  },
  {
    category: 'Frontend',
    technologies: [
      'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion',
      'Three.js', 'React Query', 'Zustand', 'Wagmi', 'RainbowKit'
    ]
  },
  {
    category: 'Backend',
    technologies: [
      'Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'MongoDB',
      'Redis', 'Docker', 'AWS', 'Vercel', 'Prisma'
    ]
  },
  {
    category: 'Tools & Others',
    technologies: [
      'Git', 'GitHub Actions', 'Jest', 'Cypress', 'Figma',
      'Postman', 'VS Code', 'Linux', 'Nginx', 'CloudFlare'
    ]
  }
]

const achievements = [
  {
    icon: <Award size={24} />,
    title: 'DeFi Protocol Launch',
    description: 'Successfully launched a DeFi lending protocol that secured $2M+ TVL'
  },
  {
    icon: <Shield size={24} />,
    title: 'Security Audits',
    description: 'Conducted smart contract audits and implemented security best practices'
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Gas Optimization',
    description: 'Optimized smart contracts reducing gas costs by 40% for users'
  },
  {
    icon: <Globe size={24} />,
    title: 'Multi-chain Deployment',
    description: 'Deployed applications across 5+ blockchain networks'
  }
]

export default function About() {
  return (
    <section id="about" className={styles.about}>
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
              01.
            </motion.span>
            <motion.h2 className={styles.title} variants={fadeInUp}>
              About Me
            </motion.h2>
          </div>

          <div className={styles.aboutContent}>
            <motion.div className={styles.textContent} variants={fadeInLeft}>
              <div className={styles.description}>
                <p>
                  Hello! I'm a passionate <span className={styles.highlight}>Web3 developer</span> and 
                  blockchain engineer with a deep love for building decentralized applications that 
                  push the boundaries of what's possible in the digital world.
                </p>
                
                <p>
                  My journey into blockchain started in 2021 when I first discovered the potential 
                  of smart contracts. Since then, I've been fascinated by the technology and have 
                  dedicated myself to mastering both the technical and philosophical aspects of 
                  decentralized systems.
                </p>
                
                <p>
                  I specialize in building <span className={styles.highlight}>DeFi protocols</span>, 
                  <span className={styles.highlight}> NFT marketplaces</span>, and 
                  <span className={styles.highlight}> full-stack dApps</span> that prioritize 
                  security, user experience, and scalability. My goal is to make Web3 technology 
                  more accessible and user-friendly for everyone.
                </p>
                
                <p>
                  When I'm not coding, you can find me contributing to open-source projects, 
                  writing technical articles about blockchain development, or exploring the 
                  latest trends in decentralized finance.
                </p>
              </div>

              <div className={styles.achievements}>
                <h3>Key Achievements</h3>
                <div className={styles.achievementsList}>
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      className={styles.achievementItem}
                      variants={fadeInUp}
                      custom={index}
                    >
                      <div className={styles.achievementIcon}>
                        {achievement.icon}
                      </div>
                      <div className={styles.achievementContent}>
                        <h4>{achievement.title}</h4>
                        <p>{achievement.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className={styles.skillsContent} variants={fadeInRight}>
              <div className={styles.profileImage}>
                <div className={styles.imageWrapper}>
                  <img
                    src="/me/Mohsin5.png"
                    alt="Profile"
                    className={styles.image}
                  />
                  <div className={styles.imageOverlay}>
                    <div className={styles.overlayContent}>
                      <Code size={48} />
                      <span>Web3 Developer</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.skills}>
                <h3>Technologies I work with</h3>
                <div className={styles.skillsGrid}>
                  {skills.map((skillGroup, index) => (
                    <motion.div
                      key={index}
                      className={styles.skillGroup}
                      variants={fadeInUp}
                      custom={index}
                    >
                      <h4 className={styles.skillCategory}>
                        {skillGroup.category}
                      </h4>
                      <div className={styles.skillTags}>
                        {skillGroup.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            className={styles.skillTag}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div className={styles.stats} variants={fadeInUp}>
            <div className={styles.stat}>
              <div className={styles.statIcon}>
                <Zap size={32} />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Smart Contracts Deployed</span>
              </div>
            </div>
            
            <div className={styles.stat}>
              <div className={styles.statIcon}>
                <Shield size={32} />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statNumber}>$5M+</span>
                <span className={styles.statLabel}>Total Value Secured</span>
              </div>
            </div>
            
            <div className={styles.stat}>
              <div className={styles.statIcon}>
                <Globe size={32} />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statNumber}>8</span>
                <span className={styles.statLabel}>Blockchain Networks</span>
              </div>
            </div>
            
            <div className={styles.stat}>
              <div className={styles.statIcon}>
                <Code size={32} />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statNumber}>100K+</span>
                <span className={styles.statLabel}>Lines of Code</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}