'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import styles from './ThemeToggle.module.scss'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={styles.toggle}>
        <div className={styles.placeholder} />
      </div>
    )
  }

  const isDark = theme === 'dark'

  return (
    <motion.button
      className={styles.toggle}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        className={styles.slider}
        animate={{
          x: isDark ? 0 : 24
        }}
        transition={{
          type: "spring",
          stiffness: 700,
          damping: 30
        }}
      >
        <motion.div
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 180, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={styles.icon}
        >
          {isDark ? <Moon size={14} /> : <Sun size={14} />}
        </motion.div>
      </motion.div>
      
      <div className={styles.track}>
        <div className={`${styles.trackIcon} ${styles.sunIcon}`}>
          <Sun size={12} />
        </div>
        <div className={`${styles.trackIcon} ${styles.moonIcon}`}>
          <Moon size={12} />
        </div>
      </div>
    </motion.button>
  )
}