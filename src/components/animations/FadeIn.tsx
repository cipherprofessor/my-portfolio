'use client'

import { ReactNode } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { ANIMATION } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

interface FadeInProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  /** Animation duration in seconds */
  duration?: number
  /** Delay before animation starts */
  delay?: number
  /** Direction to fade from */
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  /** Distance to move (in pixels) */
  distance?: number
}

/**
 * FadeIn - Simple fade in animation component
 *
 * A lightweight alternative to ScrollReveal for cases where you don't need
 * scroll-triggered animations, just a simple fade in on mount.
 *
 * Usage:
 * ```tsx
 * <FadeIn direction="up" delay={0.2}>
 *   <YourContent />
 * </FadeIn>
 * ```
 */
export default function FadeIn({
  children,
  duration = ANIMATION.normal,
  delay = 0,
  direction = 'none',
  distance = 20,
  ...props
}: FadeInProps) {
  const reducedMotion = prefersReducedMotion()

  // Calculate initial position based on direction
  const getInitialTransform = () => {
    if (reducedMotion) return {}

    switch (direction) {
      case 'up':
        return { y: distance }
      case 'down':
        return { y: -distance }
      case 'left':
        return { x: distance }
      case 'right':
        return { x: -distance }
      default:
        return {}
    }
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...getInitialTransform(),
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration,
        delay,
        ease: ANIMATION.easeOut,
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
