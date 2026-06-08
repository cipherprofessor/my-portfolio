'use client'

import { Quote } from 'lucide-react'
import StarRating from '@/components/ui/StarRating/StarRating'

interface TestimonialCardProps {
  clientName: string
  role: string
  company: string
  quote: string
  rating: number
  avatar?: string
  featured?: boolean
}

export default function TestimonialCard({
  clientName,
  role,
  company,
  quote,
  rating,
  avatar,
  featured = false,
}: TestimonialCardProps) {
  return (
    <div
      className={`card-ctf group relative flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        featured ? 'border-ctf-primary shadow-glow-green' : ''
      }`}
    >
      {/* Quote Icon */}
      <div className="mb-4">
        <Quote className="text-ctf-primary opacity-50 transition-opacity duration-300 group-hover:opacity-70" size={32} />
      </div>

      {/* Quote Text */}
      <blockquote className="mb-6 flex-1 text-text-secondary leading-relaxed transition-colors duration-300">
        "{quote}"
      </blockquote>

      {/* Rating */}
      <div className="mb-4">
        <StarRating rating={rating} size={18} />
      </div>

      {/* Client Info */}
      <div className="flex items-center gap-4">
        {avatar && (
          <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-ctf-primary/30 transition-all duration-300 group-hover:border-ctf-primary/50">
            <img
              src={avatar}
              alt={clientName}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <div className="flex-1">
          <p className="font-display text-text-primary transition-colors duration-300">{clientName}</p>
          <p className="text-sm text-text-tertiary transition-colors duration-300">
            {role} at {company}
          </p>
        </div>
      </div>

      {/* Featured Badge */}
      {featured && (
        <div className="absolute -right-2 -top-2 rounded-full bg-ctf-primary px-3 py-1 text-xs font-bold uppercase text-white dark:text-dark transition-all duration-300 shadow-md">
          Featured
        </div>
      )}
    </div>
  )
}
