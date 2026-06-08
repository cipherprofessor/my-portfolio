'use client'

import { motion } from 'framer-motion'
import { charRevealContainer, charReveal } from '@/lib/animation'
import styles from './TextReveal.module.scss'

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  staggerDelay?: number
}

export default function TextReveal({
  text,
  className = '',
  delay = 0.2,
  staggerDelay = 0.03
}: TextRevealProps) {
  // Split text into lines first
  const lines = text.split('\n')

  return (
    <motion.div
      className={`${styles.textRevealContainer} ${className}`}
      variants={{
        initial: {},
        animate: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay
          }
        }
      }}
      initial="initial"
      animate="animate"
    >
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className={styles.line}>
          {line.split('').map((char, charIndex) => (
            <motion.span
              key={`${lineIndex}-${charIndex}`}
              className={styles.char}
              variants={charReveal}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </div>
      ))}
    </motion.div>
  )
}
