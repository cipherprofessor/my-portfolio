'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import styles from './FloatingElements.module.scss'

interface FloatingElement {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
  shape: 'circle' | 'square' | 'triangle' | 'hexagon'
  color: string
}

// Predefined elements to ensure consistent SSR/client rendering
const PREDEFINED_ELEMENTS: FloatingElement[] = [
  { id: 0, x: 15.3, y: 25.4, size: 6, delay: 1.2, duration: 28, shape: 'circle', color: 'var(--accent-primary)' },
  { id: 1, x: 78.9, y: 45.1, size: 8, delay: 0.5, duration: 32, shape: 'square', color: 'var(--accent-secondary)' },
  { id: 2, x: 35.7, y: 78.3, size: 5, delay: 2.1, duration: 25, shape: 'triangle', color: 'var(--accent-tertiary)' },
  { id: 3, x: 62.4, y: 12.8, size: 7, delay: 1.8, duration: 30, shape: 'hexagon', color: 'var(--web3-ethereum)' },
  { id: 4, x: 8.6, y: 67.2, size: 4, delay: 0.8, duration: 35, shape: 'circle', color: 'var(--web3-bitcoin)' },
  { id: 5, x: 92.1, y: 33.5, size: 9, delay: 3.2, duration: 22, shape: 'square', color: 'var(--web3-polygon)' },
  { id: 6, x: 45.8, y: 58.9, size: 6, delay: 1.5, duration: 29, shape: 'triangle', color: 'var(--accent-primary)' },
  { id: 7, x: 71.3, y: 8.7, size: 5, delay: 2.7, duration: 26, shape: 'hexagon', color: 'var(--accent-secondary)' },
  { id: 8, x: 22.9, y: 84.6, size: 7, delay: 0.3, duration: 31, shape: 'circle', color: 'var(--accent-tertiary)' },
  { id: 9, x: 88.4, y: 19.2, size: 8, delay: 4.1, duration: 24, shape: 'square', color: 'var(--web3-ethereum)' },
  { id: 10, x: 12.7, y: 42.8, size: 4, delay: 1.9, duration: 33, shape: 'triangle', color: 'var(--web3-bitcoin)' },
  { id: 11, x: 67.5, y: 76.1, size: 6, delay: 2.4, duration: 27, shape: 'hexagon', color: 'var(--web3-polygon)' },
  { id: 12, x: 38.2, y: 15.4, size: 9, delay: 0.7, duration: 34, shape: 'circle', color: 'var(--accent-primary)' },
  { id: 13, x: 84.9, y: 52.7, size: 5, delay: 3.6, duration: 23, shape: 'square', color: 'var(--accent-secondary)' },
  { id: 14, x: 55.1, y: 89.3, size: 7, delay: 1.1, duration: 28, shape: 'triangle', color: 'var(--accent-tertiary)' },
  { id: 15, x: 29.6, y: 31.8, size: 8, delay: 2.8, duration: 26, shape: 'hexagon', color: 'var(--web3-ethereum)' },
  { id: 16, x: 76.8, y: 63.5, size: 4, delay: 0.9, duration: 32, shape: 'circle', color: 'var(--web3-bitcoin)' },
  { id: 17, x: 18.3, y: 9.6, size: 6, delay: 4.3, duration: 25, shape: 'square', color: 'var(--web3-polygon)' },
  { id: 18, x: 93.7, y: 48.2, size: 5, delay: 1.6, duration: 30, shape: 'triangle', color: 'var(--accent-primary)' },
  { id: 19, x: 41.4, y: 72.9, size: 7, delay: 3.4, duration: 29, shape: 'hexagon', color: 'var(--accent-secondary)' }
]

// Predefined particles with consistent positions
const PREDEFINED_PARTICLES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  x: (i * 23.7 + 15.3) % 100, // Deterministic but varied positions
  y: (i * 17.2 + 8.9) % 100
}))

export default function FloatingElements() {
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const getShapeStyles = (shape: FloatingElement['shape'], size: number) => {
    const baseStyles = {
      width: `${size}px`,
      height: `${size}px`,
    }

    switch (shape) {
      case 'circle':
        return {
          ...baseStyles,
          borderRadius: '50%'
        }
      case 'square':
        return {
          ...baseStyles,
          borderRadius: '2px'
        }
      case 'triangle':
        return {
          width: 0,
          height: 0,
          borderLeft: `${size / 2}px solid transparent`,
          borderRight: `${size / 2}px solid transparent`,
          borderBottom: `${size}px solid currentColor`,
          backgroundColor: 'transparent'
        }
      case 'hexagon':
        return {
          ...baseStyles,
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
        }
      default:
        return baseStyles
    }
  }

  // Don't render anything during SSR to prevent hydration issues
  if (!mounted) {
    return (
      <div ref={containerRef} className={styles.container}>
        <div className={styles.grid}>
          <svg
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="grid"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 50 0 L 0 0 0 50"
                  fill="none"
                  stroke="var(--border-secondary)"
                  strokeWidth="1"
                  opacity="0.3"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={styles.container}>
      {PREDEFINED_ELEMENTS.map((element) => (
        <motion.div
          key={element.id}
          className={styles.element}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            color: element.color,
            backgroundColor: element.shape === 'triangle' ? 'transparent' : element.color,
            ...getShapeStyles(element.shape, element.size)
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
      
      {/* Grid pattern */}
      <div className={styles.grid}>
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="var(--border-secondary)"
                strokeWidth="1"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated lines */}
      <div className={styles.lines}>
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className={styles.line}
            style={{
              top: `${20 + i * 15}%`,
              left: 0,
              right: 0
            }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 4,
              delay: i * 0.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Particle system with predefined positions */}
      <div className={styles.particles}>
        {PREDEFINED_PARTICLES.map((particle) => (
          <motion.div
            key={particle.id}
            className={styles.particle}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2 + (particle.id % 3), // Deterministic but varied duration
              delay: (particle.id % 5), // Deterministic but varied delay
              repeat: Infinity,
              ease: 'easeOut'
            }}
          />
        ))}
      </div>
    </div>
  )
}