'use client'

import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  showNumber?: boolean
  className?: string
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = 16,
  showNumber = false,
  className = '',
}: StarRatingProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: maxRating }).map((_, index) => (
        <Star
          key={index}
          size={size}
          className={`${
            index < rating
              ? 'fill-ctf-primary text-ctf-primary'
              : 'fill-transparent text-text-tertiary'
          } transition-colors duration-300`}
        />
      ))}
      {showNumber && (
        <span className="ml-2 text-sm text-text-secondary transition-colors duration-300">
          {rating.toFixed(1)} / {maxRating}
        </span>
      )}
    </div>
  )
}
