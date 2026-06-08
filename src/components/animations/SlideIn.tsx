'use client'

import { ReactNode } from 'react'
import { motion, HTMLMotionProps, Variants } from 'framer-motion'
import { ANIMATION } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

interface SlideInProps extends Omit<HTMLMotionProps<'div'>, 'children' | 'variants'> {
  children: ReactNode
  /** Direction to slide from */
  from: 'left' | 'right' | 'top' | 'bottom'
  /** Animation duration in seconds */
  duration?: number
  /** Delay before animation starts */
  delay?: number
  /** Distance to slide (in pixels or viewport units) */
  distance?: number | string
  /** Apply stagger to direct children */
  stagger?: boolean
  /** Stagger delay between children */
  staggerDelay?: number
}

/**
 * SlideIn - Slide animation component
 *
 * Slides content in from a specified direction with optional stagger effect.
 *
 * Usage:
 * ```tsx
 * <SlideIn from="left" stagger>
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * </SlideIn>
 * ```
 */
export default function SlideIn({
  children,
  from,
  duration = ANIMATION.normal,
  delay = 0,
  distance = 100,
  stagger = false,
  staggerDelay = ANIMATION.staggerChildren,
  ...props
}: SlideInProps) {
  const reducedMotion = prefersReducedMotion()

  // Calculate initial position based on direction
  const getInitialPosition = () => {
    if (reducedMotion) return {}

    const dist = typeof distance === 'number' ? `${distance}px` : distance

    switch (from) {
      case 'left':
        return { x: `-${dist}` }
      case 'right':
        return { x: dist }
      case 'top':
        return { y: `-${dist}` }
      case 'bottom':
        return { y: dist }
      default:
        return {}
    }
  }

  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
      ...getInitialPosition(),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: ANIMATION.easeOut,
        ...(stagger && {
          staggerChildren: staggerDelay,
          delayChildren: ANIMATION.delayChildren,
        }),
      },
    },
  }

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      ...getInitialPosition(),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: ANIMATION.fast,
        ease: ANIMATION.easeOut,
      },
    },
  }

  if (reducedMotion) {
    return <div {...props}>{children}</div>
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      {...props}
    >
      {stagger
        ? Array.isArray(children)
          ? children.map((child, i) => (
              <motion.div key={i} variants={itemVariants}>
                {child}
              </motion.div>
            ))
          : children
        : children}
    </motion.div>
  )
}
