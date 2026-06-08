'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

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
  // Base button styles
  const baseStyles = 'relative inline-flex items-center justify-center border-none rounded-md font-body font-medium no-underline cursor-pointer transition-all duration-300 overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-ctf-primary focus-visible:outline-offset-2'

  // Variant styles
  const variantStyles = {
    primary: 'bg-gradient-matrix text-white dark:text-dark shadow-glow-green hover:shadow-glow-green-intense hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-gradient-cyber text-white dark:text-dark shadow-glow-cyan hover:shadow-glow-cyan hover:-translate-y-0.5 active:translate-y-0',
    outline: 'bg-transparent text-ctf-primary border-2 border-ctf-primary hover:bg-ctf-primary hover:text-white dark:hover:text-dark hover:shadow-glow-green',
    ghost: 'bg-transparent text-text-secondary hover:bg-bg-elevated hover:text-ctf-primary',
  }

  // Size styles
  const sizeStyles = {
    small: 'px-4 py-2 text-sm min-h-[36px]',
    medium: 'px-6 py-3 text-base min-h-[44px]',
    large: 'px-8 py-4 text-lg min-h-[52px]',
  }

  // Disabled/Loading styles
  const stateStyles = cn(
    isLoading && 'cursor-not-allowed',
    disabled && 'cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-none'
  )

  return (
    <motion.button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        stateStyles,
        className
      )}
      whileHover={!disabled && !isLoading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
      disabled={disabled || isLoading}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading && (
          <motion.div
            className="h-4 w-4 rounded-full border-2 border-transparent border-t-current"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <span className={cn('whitespace-nowrap', isLoading && 'opacity-70')}>
          {children}
        </span>

        {icon && <span className="flex items-center justify-center">{icon}</span>}
      </span>
    </motion.button>
  )
}