'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'

import styles from './Button.module.scss'
import { hoverScale } from '@/lib/animation'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  isLoading?: boolean
  icon?: ReactNode
}

export default function Button({
  children,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  icon,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const buttonClasses = [
    styles.button,
    styles[variant],
    styles[size],
    isLoading && styles.loading,
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ')

  return (
    <motion.button
      className={buttonClasses}
      variants={hoverScale}
      initial="initial"
      whileHover={!disabled && !isLoading ? "hover" : "initial"}
      whileTap={!disabled && !isLoading ? "tap" : "initial"}
      disabled={disabled || isLoading}
      {...props}
    >
      <span className={styles.content}>
        {isLoading && (
          <motion.div
            className={styles.spinner}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        )}
        
        <span className={styles.text}>
          {children}
        </span>
        
        {icon && (
          <span className={styles.icon}>
            {icon}
          </span>
        )}
      </span>
      
      <div className={styles.glow} />
    </motion.button>
  )
}