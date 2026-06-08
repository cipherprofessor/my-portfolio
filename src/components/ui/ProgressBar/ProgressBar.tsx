'use client'

import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface ProgressBarProps {
  progress: number
  label?: string
  showPercentage?: boolean
  color?: 'primary' | 'secondary' | 'tertiary'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
  className?: string
}

export default function ProgressBar({
  progress,
  label,
  showPercentage = true,
  color = 'primary',
  size = 'md',
  animated = true,
  className = '',
}: ProgressBarProps) {
  const [currentProgress, setCurrentProgress] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && animated) {
      const timer = setTimeout(() => {
        setCurrentProgress(progress)
      }, 100)
      return () => clearTimeout(timer)
    } else if (!animated) {
      setCurrentProgress(progress)
    }
  }, [isInView, progress, animated])

  const colorClasses = {
    primary: 'bg-ctf-primary',
    secondary: 'bg-ctf-secondary',
    tertiary: 'bg-gradient-to-r from-ctf-primary to-ctf-secondary',
  }

  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  }

  return (
    <div ref={ref} className={className}>
      {(label || showPercentage) && (
        <div className="mb-1 flex justify-between text-xs">
          {label && <span className="text-fg-subtle">{label}</span>}
          {showPercentage && (
            <span className={color === 'primary' ? 'text-ctf-primary' : 'text-ctf-secondary'}>
              {progress}%
            </span>
          )}
        </div>
      )}
      <div className={`overflow-hidden rounded-full bg-dark-elevated ${sizeClasses[size]}`}>
        <div
          className={`${sizeClasses[size]} rounded-full transition-all duration-1000 ease-out ${colorClasses[color]}`}
          style={{ width: `${currentProgress}%` }}
        />
      </div>
    </div>
  )
}
