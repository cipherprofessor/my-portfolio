'use client'

import { useState, useMemo } from 'react'
import { Filter, Search, X } from 'lucide-react'
import { ScrollReveal } from '@/components/animations'
import BlogCard from './BlogCard'
import type { BlogPost, BlogMetadata, BlogCategory } from '@/types/blog'

interface BlogListProps {
  posts: BlogPost[]
  metadata: BlogMetadata
}

export default function BlogList({ posts, metadata }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  // Filter posts based on category, search, and tags
  const filteredPosts = useMemo(() => {
    let filtered = posts

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter((post) => post.category === activeCategory)
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.description.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter((post) =>
        selectedTags.every((tag) => post.tags.includes(tag))
      )
    }

    return filtered
  }, [posts, activeCategory, searchQuery, selectedTags])

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const clearFilters = () => {
    setActiveCategory('all')
    setSearchQuery('')
    setSelectedTags([])
  }

  const hasActiveFilters =
    activeCategory !== 'all' || searchQuery !== '' || selectedTags.length > 0

  return (
    <div className="mx-auto max-w-6xl">
      {/* Filters Section */}
      <ScrollReveal variant="slideUp" delay={0.1}>
        <div className="card-ctf mb-8 p-6">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle"
              />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-line bg-dark-elevated py-3 pl-12 pr-4 text-fg placeholder:text-fg-subtle focus:border-ctf-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-fg-subtle">
              <Filter size={16} />
              <span className="font-display uppercase">Category</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeCategory === 'all'
                    ? 'bg-ctf-primary text-dark'
                    : 'border border-line bg-dark-elevated text-fg-muted hover:border-ctf-primary hover:text-ctf-primary'
                }`}
              >
                All ({posts.length})
              </button>
              {metadata.categories.map((category) => (
                <button
                  key={category.slug}
                  onClick={() => setActiveCategory(category.slug)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    activeCategory === category.slug
                      ? 'bg-ctf-primary text-dark'
                      : 'border border-line bg-dark-elevated text-fg-muted hover:border-ctf-primary hover:text-ctf-primary'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Popular Tags */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-fg-subtle">
              <Filter size={16} />
              <span className="font-display uppercase">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {metadata.tags.slice(0, 10).map((tag) => (
                <button
                  key={tag.name}
                  onClick={() => toggleTag(tag.name)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    selectedTags.includes(tag.name)
                      ? 'bg-ctf-secondary text-dark'
                      : 'border border-line bg-dark-elevated text-fg-subtle hover:border-ctf-secondary hover:text-ctf-secondary'
                  }`}
                >
                  {tag.name} ({tag.count})
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
              <div className="text-sm text-fg-subtle">
                {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}{' '}
                found
              </div>
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm text-ctf-primary hover:text-ctf-secondary transition-colors"
              >
                <X size={16} />
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* Blog Posts Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      ) : (
        <ScrollReveal variant="fadeIn">
          <div className="card-ctf p-12 text-center">
            <div className="mb-4 text-6xl">🔍</div>
            <h3 className="mb-2 font-display text-xl text-fg">No articles found</h3>
            <p className="mb-4 text-fg-muted">
              Try adjusting your filters or search query to find what you're looking for.
            </p>
            <button
              onClick={clearFilters}
              className="text-ctf-primary hover:text-ctf-secondary transition-colors"
            >
              Clear all filters
            </button>
          </div>
        </ScrollReveal>
      )}
    </div>
  )
}
