'use client'

import { ReactNode, HTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import styles from './GlassCard.module.scss'

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'default' | 'gradient' | 'cyber' | 'terminal'
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  interactive?: boolean
  hover?: 'glow' | 'lift' | 'scale' | 'none'
  border?: 'subtle' | 'default' | 'bold' | 'gradient' | 'none'
  opacity?: 'low' | 'medium' | 'high'
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  className?: string
  animate?: boolean
  noPadding?: boolean
}

export default function GlassCard({
  children,
  variant = 'default',
  blur = 'md',
  interactive = false,
  hover = 'none',
  border = 'default',
  opacity = 'medium',
  rounded = 'lg',
  className = '',
  animate = false,
  noPadding = false,
  ...props
}: GlassCardProps) {
  // Build class names based on props
  const cardClasses = cn(
    styles.glassCard,
    styles[`variant-${variant}`],
    styles[`blur-${blur}`],
    styles[`border-${border}`],
    styles[`opacity-${opacity}`],
    styles[`rounded-${rounded}`],
    {
      [styles.interactive]: interactive,
      [styles[`hover-${hover}`]]: hover !== 'none',
      [styles.noPadding]: noPadding,
    },
    className
  )

  // Animation variants
  const animationVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    },
    hover: {
      y: hover === 'lift' ? -4 : 0,
      scale: hover === 'scale' ? 1.02 : 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut'
      }
    }
  }

  if (animate) {
    return (
      <motion.div
        className={cardClasses}
        variants={animationVariants}
        initial="initial"
        animate="animate"
        whileHover={interactive || hover !== 'none' ? 'hover' : undefined}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  )
}

// Compound Components for easier usage

interface GlassCardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

export function GlassCardHeader({ children, className, ...props }: GlassCardHeaderProps) {
  return (
    <div className={cn(styles.cardHeader, className)} {...props}>
      {children}
    </div>
  )
}

interface GlassCardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

export function GlassCardBody({ children, className, ...props }: GlassCardBodyProps) {
  return (
    <div className={cn(styles.cardBody, className)} {...props}>
      {children}
    </div>
  )
}

interface GlassCardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

export function GlassCardFooter({ children, className, ...props }: GlassCardFooterProps) {
  return (
    <div className={cn(styles.cardFooter, className)} {...props}>
      {children}
    </div>
  )
}
