'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from '@/components/ui/ThemeToggle/ThemeToggle'
import { fadeInDown } from '@/lib/animation'
import styles from './Header.module.scss'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' }
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { scrollY } = useScroll()
  const pathname = usePathname()

  // Track scroll position for sticky header effect
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50)
  })

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Track active section on homepage
  useEffect(() => {
    if (pathname !== '/') return

    const handleScroll = () => {
      const sections = navItems.map(item => item.href.replace('#', ''))
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(`#${section}`)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      setIsMobileMenuOpen(false)
    }
  }

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <motion.header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}
      variants={fadeInDown}
      initial="initial"
      animate="animate"
    >
      <nav className={styles.nav}>
        {/* Logo */}
        <Link href="/" className={styles.logoWrapper}>
          <motion.div
            className={styles.logo}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className={styles.logoText}>
              <span className={styles.logoAccent}>{'<'}</span>
              <span className={styles.logoName}>Mohsin</span>
              <span className={styles.logoAccent}>{' />'}</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className={styles.desktopNav}>
          <div className={styles.navLinks}>
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault()
                    scrollToSection(item.href)
                  }
                }}
              >
                <motion.div
                  className={`${styles.navLink} ${isActive(item.href) ? styles.active : ''}`}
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
                  <span className={styles.navLabel}>{item.label}</span>
                  <span className={styles.navUnderline}></span>
                </motion.div>
              </Link>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: { delay: 0.8 }
            }}
          >
            <ThemeToggle />
          </motion.div>
        </div>

        {/* Mobile Controls */}
        <div className={styles.mobileControls}>
          <ThemeToggle />
          <motion.button
            className={styles.mobileMenuButton}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span className={styles.menuIconWrapper}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </span>
          </motion.button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          className={styles.mobileNavOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation Menu */}
      <motion.div
        className={styles.mobileNav}
        initial={{ x: '100%' }}
        animate={{
          x: isMobileMenuOpen ? 0 : '100%'
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30
        }}
      >
        <div className={styles.mobileNavContent}>
          <nav className={styles.mobileNavLinks}>
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault()
                    scrollToSection(item.href)
                  } else {
                    setIsMobileMenuOpen(false)
                  }
                }}
              >
                <motion.div
                  className={`${styles.mobileNavLink} ${isActive(item.href) ? styles.active : ''}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{
                    opacity: isMobileMenuOpen ? 1 : 0,
                    x: isMobileMenuOpen ? 0 : 50,
                    transition: { delay: index * 0.05 + 0.1 }
                  }}
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={styles.navNumber}>0{index + 1}.</span>
                  <span className={styles.navLabel}>{item.label}</span>
                </motion.div>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Footer */}
          <motion.div
            className={styles.mobileNavFooter}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isMobileMenuOpen ? 1 : 0,
              y: isMobileMenuOpen ? 0 : 20,
              transition: { delay: 0.4 }
            }}
          >
            <p className={styles.mobileNavFooterText}>
              Built with Next.js & Framer Motion
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.header>
  )
}
