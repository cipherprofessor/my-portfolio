'use client'

import Link from 'next/link'
import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/animations'
import type { BlogPost } from '@/types/blog'

interface BlogCardProps {
  post: BlogPost
  index?: number
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
    security: {
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      border: 'border-red-500/30',
    },
    development: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-400',
      border: 'border-blue-500/30',
    },
    architecture: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
      border: 'border-purple-500/30',
    },
    devops: {
      bg: 'bg-green-500/10',
      text: 'text-green-400',
      border: 'border-green-500/30',
    },
    tutorial: {
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-400',
      border: 'border-yellow-500/30',
    },
    insights: {
      bg: 'bg-ctf-secondary/10',
      text: 'text-ctf-secondary',
      border: 'border-ctf-secondary/30',
    },
  }

  const color = categoryColors[post.category] || {
    bg: 'bg-ctf-primary/10',
    text: 'text-ctf-primary',
    border: 'border-ctf-primary/30',
  }

  return (
    <FadeIn delay={index * 0.1}>
      <Link href={`/blog/${post.slug}`} className="group block">
        <article className="card-ctf h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-ctf-primary/50">
          {/* Cover Image */}
          {post.coverImage && (
            <div className="relative h-48 overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60" />
            </div>
          )}

          <div className="p-6">
            {/* Category Badge */}
            <div className="mb-3 flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${color.bg} ${color.text} ${color.border} border`}
              >
                {post.category}
              </span>
              {post.featured && (
                <span className="rounded-full bg-ctf-primary/20 px-3 py-1 text-xs font-medium text-ctf-primary border border-ctf-primary/30">
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="mb-3 font-display text-xl text-fg group-hover:text-ctf-primary transition-colors">
              {post.title}
            </h2>

            {/* Description */}
            <p className="mb-4 line-clamp-3 text-sm text-fg-muted">{post.description}</p>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 text-xs text-fg-subtle"
                  >
                    <Tag size={12} />
                    {tag}
                  </span>
                ))}
                {post.tags.length > 3 && (
                  <span className="text-xs text-fg-subtle">+{post.tags.length - 3} more</span>
                )}
              </div>
            )}

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-xs text-fg-subtle">
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{post.readingTime}</span>
              </div>
            </div>

            {/* Read More */}
            <div className="mt-4 flex items-center gap-2 text-sm text-ctf-primary group-hover:gap-3 transition-all">
              <span>Read Article</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </article>
      </Link>
    </FadeIn>
  )
}
