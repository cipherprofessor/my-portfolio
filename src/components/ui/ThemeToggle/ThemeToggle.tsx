'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="relative h-[30px] w-[54px] overflow-hidden rounded-[20px] border-2 border-line bg-dark-muted">
        <div className="m-0.5 h-6 w-6 rounded-full bg-dark-surface" />
      </div>
    )
  }

  const isDark = theme === 'dark'

  return (
    <motion.button
      className="relative h-[30px] w-[54px] cursor-pointer overflow-hidden rounded-[20px] border-2 border-line bg-dark-muted transition-all duration-300 hover:border-ctf-primary hover:shadow-glow-green"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Slider */}
      <motion.div
        className="absolute left-0.5 top-0.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-ctf-primary shadow-[0_2px_8px_rgba(0,255,65,0.4)]"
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
          className="flex items-center justify-center text-bg-primary"
        >
          {isDark ? <Moon size={14} /> : <Sun size={14} />}
        </motion.div>
      </motion.div>

      {/* Track Icons */}
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <div className="flex h-4 w-4 items-center justify-center text-yellow-500 opacity-50">
          <Sun size={12} />
        </div>
        <div className="flex h-4 w-4 items-center justify-center text-ctf-secondary opacity-50">
          <Moon size={12} />
        </div>
      </div>
    </motion.button>
  )
}