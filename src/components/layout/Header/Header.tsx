'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from '@/components/ui/ThemeToggle/ThemeToggle'
// import { fadeInDown } from '@/lib/animations'
import styles from './Header.module.scss'
import { fadeInDown } from '@/lib/animation'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50)
  })

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}
      variants={fadeInDown}
      initial="initial"
      animate="animate"
    >
      <nav className={styles.nav}>
        <motion.div
          className={styles.logo}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={styles.logoText}>
            <span className={styles.logoAccent}>{'<'}</span>
            Mohsin Manzoor Bhat
            <span className={styles.logoAccent}>{'/>'}</span>
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className={styles.desktopNav}>
          {navItems.map((item, index) => (
            <motion.button
              key={item.href}
              className={styles.navLink}
              onClick={() => scrollToSection(item.href)}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { delay: index * 0.1 + 0.2 }
              }}
            >
              <span className={styles.navNumber}>0{index + 1}.</span>
              {item.label}
            </motion.button>
          ))}
          
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className={styles.mobileControls}>
          <ThemeToggle />
          <motion.button
            className={styles.mobileMenuButton}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <motion.div
        className={styles.mobileNav}
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: isMobileMenuOpen ? 1 : 0,
          height: isMobileMenuOpen ? 'auto' : 0
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className={styles.mobileNavContent}>
          {navItems.map((item, index) => (
            <motion.button
              key={item.href}
              className={styles.mobileNavLink}
              onClick={() => scrollToSection(item.href)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: isMobileMenuOpen ? 1 : 0,
                x: isMobileMenuOpen ? 0 : -20,
                transition: { delay: index * 0.1 }
              }}
            >
              <span className={styles.navNumber}>0{index + 1}.</span>
              {item.label}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.header>
  )
}