'use client'

import { ReactNode, useRef } from 'react'
import { motion, useInView, Variants } from 'framer-motion'
import { ANIMATION } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

interface ScrollRevealProps {
  children: ReactNode
  /** Animation variant type */
  variant?: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scaleIn'
  /** Animation duration in seconds */
  duration?: number
  /** Delay before animation starts */
  delay?: number
  /** Only animate once (default: true) */
  once?: boolean
  /** Threshold for triggering animation (0-1) */
  threshold?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * ScrollReveal - Animates children when they scroll into view
 *
 * Features:
 * - Multiple animation variants
 * - Respects user's reduced motion preferences
 * - Configurable threshold and delays
 * - Optimized with useInView hook
 *
 * Usage:
 * ```tsx
 * <ScrollReveal variant="slideUp" delay={0.2}>
 *   <YourContent />
 * </ScrollReveal>
 * ```
 */
export default function ScrollReveal({
  children,
  variant = 'fadeIn',
  duration = ANIMATION.normal,
  delay = 0,
  once = true,
  threshold = 0.2,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount: threshold })
  const reducedMotion = prefersReducedMotion()

  // Animation variants
  const variants: Record<string, Variants> = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    slideUp: {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0 },
    },
    slideDown: {
      hidden: { opacity: 0, y: -40 },
      visible: { opacity: 1, y: 0 },
    },
    slideLeft: {
      hidden: { opacity: 0, x: 40 },
      visible: { opacity: 1, x: 0 },
    },
    slideRight: {
      hidden: { opacity: 0, x: -40 },
      visible: { opacity: 1, x: 0 },
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 },
    },
  }

  // If user prefers reduced motion, render without animation
  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[variant]}
      transition={{
        duration,
        delay,
        ease: ANIMATION.easeOut,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
