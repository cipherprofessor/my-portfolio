import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { BlogPost, BlogPostWithContent, BlogCategory, BlogMetadata } from '@/types/blog'

const BLOG_DIRECTORY = path.join(process.cwd(), 'src/content/blog')

/**
 * Get all blog posts from the content directory
 */
export function getAllPosts(): BlogPost[] {
  // Ensure directory exists
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return []
  }

  const fileNames = fs.readdirSync(BLOG_DIRECTORY)
  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '')
      const fullPath = path.join(BLOG_DIRECTORY, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      const stats = readingTime(content)

      return {
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        lastModified: data.lastModified,
        category: data.category,
        tags: data.tags || [],
        author: data.author || {
          name: 'Mohsin Manzoor',
          avatar: '/images/avatar.jpg',
        },
        coverImage: data.coverImage,
        readingTime: stats.text,
        featured: data.featured || false,
        published: data.published !== false, // default to true
      } as BlogPost
    })
    .filter((post) => post.published) // Only return published posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // Sort by date descending

  return posts
}

/**
 * Get a single blog post by slug
 */
export function getPostBySlug(slug: string): BlogPostWithContent | null {
  try {
    const fullPath = path.join(BLOG_DIRECTORY, `${slug}.mdx`)

    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    const stats = readingTime(content)

    return {
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      lastModified: data.lastModified,
      category: data.category,
      tags: data.tags || [],
      author: data.author || {
        name: 'Mohsin Manzoor',
        avatar: '/images/avatar.jpg',
      },
      coverImage: data.coverImage,
      readingTime: stats.text,
      featured: data.featured || false,
      published: data.published !== false,
      content,
    } as BlogPostWithContent
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error)
    return null
  }
}

/**
 * Get posts by category
 */
export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  const allPosts = getAllPosts()

  if (category === 'all') {
    return allPosts
  }

  return allPosts.filter((post) => post.category === category)
}

/**
 * Get posts by tag
 */
export function getPostsByTag(tag: string): BlogPost[] {
  const allPosts = getAllPosts()
  return allPosts.filter((post) => post.tags.includes(tag))
}

/**
 * Get featured posts
 */
export function getFeaturedPosts(): BlogPost[] {
  const allPosts = getAllPosts()
  return allPosts.filter((post) => post.featured)
}

/**
 * Get recent posts
 */
export function getRecentPosts(limit: number = 5): BlogPost[] {
  const allPosts = getAllPosts()
  return allPosts.slice(0, limit)
}

/**
 * Get blog metadata (categories, tags, counts)
 */
export function getBlogMetadata(): BlogMetadata {
  const allPosts = getAllPosts()

  // Count posts per category
  const categoryCounts: Record<string, number> = {}
  allPosts.forEach((post) => {
    categoryCounts[post.category] = (categoryCounts[post.category] || 0) + 1
  })

  // Count posts per tag
  const tagCounts: Record<string, number> = {}
  allPosts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1
    })
  })

  return {
    totalPosts: allPosts.length,
    categories: Object.entries(categoryCounts)
      .map(([name, count]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        count,
        slug: name as BlogCategory,
      }))
      .sort((a, b) => b.count - a.count),
    tags: Object.entries(tagCounts)
      .map(([name, count]) => ({
        name,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20), // Top 20 tags
  }
}

/**
 * Get related posts based on tags and category
 */
export function getRelatedPosts(currentSlug: string, limit: number = 3): BlogPost[] {
  const currentPost = getPostBySlug(currentSlug)
  if (!currentPost) return []

  const allPosts = getAllPosts().filter((post) => post.slug !== currentSlug)

  // Score posts based on shared tags and category
  const scoredPosts = allPosts.map((post) => {
    let score = 0

    // Same category = +3 points
    if (post.category === currentPost.category) {
      score += 3
    }

    // Each shared tag = +1 point
    const sharedTags = post.tags.filter((tag) => currentPost.tags.includes(tag))
    score += sharedTags.length

    return { post, score }
  })

  // Sort by score and return top N
  return scoredPosts
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post)
}
