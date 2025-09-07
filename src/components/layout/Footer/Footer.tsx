'use client'

import { motion } from 'framer-motion'
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  MapPin, 
  Phone, 
  ArrowUp,
  Heart,
  Coffee,
  Code
} from 'lucide-react'

import styles from './Footer.module.scss'
import { staggerContainer, fadeInUp } from '@/lib/animation'

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourname',
    icon: <Github size={24} />,
    color: '#333'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourname',
    icon: <Linkedin size={24} />,
    color: '#0077b5'
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/yourname',
    icon: <Twitter size={24} />,
    color: '#1da1f2'
  },
  {
    name: 'Email',
    url: 'mailto:hello@yourname.com',
    icon: <Mail size={24} />,
    color: '#ea4335'
  }
]

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' }
]

const services = [
  'Smart Contract Development',
  'DeFi Protocol Design',
  'NFT Marketplace Creation',
  'dApp Development',
  'Blockchain Consulting',
  'Web3 Integration'
]

const technologies = [
  'Solidity',
  'React',
  'Next.js',
  'Node.js',
  'TypeScript',
  'Web3.js',
  'Hardhat',
  'IPFS'
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className={styles.footer}>
      <div className="container">
        <motion.div
          className={styles.content}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Main Footer Content */}
          <div className={styles.mainContent}>
            {/* Brand Section */}
            <motion.div className={styles.brandSection} variants={fadeInUp}>
              <div className={styles.logo}>
                <span className={styles.logoText}>
                  <span className={styles.logoAccent}>{'<'}</span>
                  YourName
                  <span className={styles.logoAccent}>{'/>'}</span>
                </span>
              </div>
              
              <p className={styles.brandDescription}>
                Passionate Web3 developer crafting the future of decentralized applications. 
                Building secure, scalable, and user-friendly blockchain solutions.
              </p>
              
              <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                  <MapPin size={16} />
                  <span>San Francisco, CA</span>
                </div>
                <div className={styles.contactItem}>
                  <Mail size={16} />
                  <span>hello@yourname.com</span>
                </div>
                <div className={styles.contactItem}>
                  <Phone size={16} />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
              
              <div className={styles.socialLinks}>
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    style={{ '--hover-color': link.color } as React.CSSProperties}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={link.name}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div className={styles.linksSection} variants={fadeInUp}>
              <h3>Quick Links</h3>
              <ul className={styles.linksList}>
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className={styles.footerLink}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div className={styles.servicesSection} variants={fadeInUp}>
              <h3>Services</h3>
              <ul className={styles.servicesList}>
                {services.map((service, index) => (
                  <li key={index} className={styles.serviceItem}>
                    <Code size={12} />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Technologies */}
            <motion.div className={styles.techSection} variants={fadeInUp}>
              <h3>Technologies</h3>
              <div className={styles.techGrid}>
                {technologies.map((tech, index) => (
                  <motion.span
                    key={index}
                    className={styles.techTag}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
              
              <div className={styles.availability}>
                <div className={styles.statusDot} />
                <span>Available for freelance work</span>
              </div>
            </motion.div>
          </div>

          {/* Newsletter Section */}
          <motion.div className={styles.newsletter} variants={fadeInUp}>
            <div className={styles.newsletterContent}>
              <h3>Stay Updated</h3>
              <p>Get the latest updates on Web3 development and blockchain trends.</p>
            </div>
            <div className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.emailInput}
              />
              <button className={styles.subscribeButton}>
                Subscribe
              </button>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div className={styles.bottomBar} variants={fadeInUp}>
            <div className={styles.copyright}>
              <p>
                © {currentYear} YourName. Made with{' '}
                <Heart size={16} className={styles.heartIcon} />{' '}
                and lots of{' '}
                <Coffee size={16} className={styles.coffeeIcon} />
              </p>
            </div>
            
            <div className={styles.bottomLinks}>
              <a href="/privacy" className={styles.bottomLink}>Privacy Policy</a>
              <a href="/terms" className={styles.bottomLink}>Terms of Service</a>
              <a href="/sitemap" className={styles.bottomLink}>Sitemap</a>
            </div>

            <motion.button
              className={styles.scrollToTop}
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className={styles.backgroundElements}>
        <div className={styles.gridPattern} />
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
      </div>
    </footer>
  )
}