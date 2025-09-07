'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Twitter, ExternalLink } from 'lucide-react'
import Button from '@/components/ui/Button/Button'

import styles from './Hero.module.scss'
import { staggerContainer, fadeInLeft, fadeInUp, fadeInRight } from '@/lib/animation'

const roles = [
  'Web3 Developer',
  'Blockchain Engineer', 
  'DeFi Architect',
  'Smart Contract Developer',
  'Full Stack Developer'
]

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const role = roles[currentRole]
    let index = 0
    setDisplayedText('')
    setIsTyping(true)

    const typeInterval = setInterval(() => {
      if (index < role.length) {
        setDisplayedText(role.slice(0, index + 1))
        index++
      } else {
        setIsTyping(false)
        clearInterval(typeInterval)
        
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [currentRole])

  const scrollToNext = () => {
    const nextSection = document.querySelector('#about')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div 
            className={styles.textSection}
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div className={styles.greeting} variants={fadeInLeft}>
              <span className={styles.greetingText}>Hi, my name is</span>
            </motion.div>

            <motion.h1 className={styles.name} variants={fadeInLeft}>
              <span className={styles.firstName}>Mohsin Manzoor</span>
              <span className={styles.lastName}>Bhat</span>
            </motion.h1>

            <motion.div className={styles.roleContainer} variants={fadeInLeft}>
              <div className={styles.roleWrapper}>
                <span className={styles.rolePrefix}>I'm a </span>
                <div className={styles.roleDisplay}>
                  <span className={styles.role}>
                    {displayedText}
                    <span className={`${styles.cursor} ${isTyping ? styles.typing : ''}`}>|</span>
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.p className={styles.description} variants={fadeInLeft}>
              I specialize in building exceptional decentralized applications, 
              smart contracts, and blockchain solutions that push the boundaries 
              of what's possible in Web3.
            </motion.p>

            <motion.div className={styles.stats} variants={fadeInUp}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>10+</span>
                <span className={styles.statLabel}>Blockchains</span>
              </div>
            </motion.div>

            <motion.div className={styles.actions} variants={fadeInUp}>
              <Button variant="primary" size="large">
                View My Work
                <ExternalLink size={18} />
              </Button>
              <Button variant="secondary" size="large">
                Download CV
              </Button>
            </motion.div>

            <motion.div className={styles.socials} variants={fadeInUp}>
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div 
            className={styles.visualSection}
            variants={fadeInRight}
            initial="initial"
            animate="animate"
          >
            <div className={styles.heroGraphic}>
              {/* Profile Image with Frames */}
              <div className={styles.profileImageContainer}>
                <div className={styles.imageFrame}>
                  <div className={styles.frameOuter}>
                    <div className={styles.frameInner}>
                      <img 
                        src="/me/Mohsin10.png" 
                        alt="Mohsin - Web3 Developer" 
                        className={styles.profileImage}
                      />
                      <div className={styles.imageOverlay}>
                        <div className={styles.overlayGradient} />
                      </div>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className={styles.frameDecoration}>
                    <div className={styles.cornerTopLeft} />
                    <div className={styles.cornerTopRight} />
                    <div className={styles.cornerBottomLeft} />
                    <div className={styles.cornerBottomRight} />
                  </div>
                </div>
              </div>

              {/* Background elements */}
              <div className={styles.blockchainNodes}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className={styles.node}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                  />
                ))}
              </div>
              
              <div className={styles.cryptoSymbols}>
                <motion.div 
                  className={styles.symbol}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  Ξ
                </motion.div>
                <motion.div 
                  className={styles.symbol}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                >
                  ₿
                </motion.div>
                <motion.div 
                  className={styles.symbol}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                  ◊
                </motion.div>
              </div>
              
              <div className={styles.codeLines}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className={styles.codeLine}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.random() * 60 + 20}%` }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatType: "reverse",
                      repeatDelay: 2
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.button
          className={styles.scrollIndicator}
          onClick={scrollToNext}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowDown size={24} />
          <span>Scroll to explore</span>
        </motion.button>
      </div>
    </section>
  )
}