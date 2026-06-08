import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, Clock, Tag, ArrowLeft, Share2 } from 'lucide-react'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog'
import { renderMDX } from '@/lib/mdx'
import BlogCard from '@/components/blog/BlogCard'
import ShareButtons from '@/components/blog/ShareButtons'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} - ${SITE_CONFIG.name}`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.lastModified,
      authors: [post.author.name],
      tags: post.tags,
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(slug, 3)
  const content = await renderMDX(post.content)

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
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      {/* Content */}
      <div className="container-ctf section-padding">
        {/* Back Button */}
        <ScrollReveal variant="fadeIn">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-ctf-primary hover:text-ctf-secondary transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Blog</span>
          </Link>
        </ScrollReveal>

        <div className="mx-auto max-w-4xl">
          {/* Article Header */}
          <ScrollReveal variant="slideUp" delay={0.1}>
            <article>
              {/* Category Badge */}
              <div className="mb-4 flex items-center gap-2">
                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-medium ${color.bg} ${color.text} ${color.border} border`}
                >
                  {post.category}
                </span>
                {post.featured && (
                  <span className="rounded-full bg-ctf-primary/20 px-4 py-1.5 text-sm font-medium text-ctf-primary border border-ctf-primary/30">
                    Featured
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="mb-4 font-display text-4xl md:text-5xl text-ctf-primary">
                {post.title}
              </h1>

              {/* Description */}
              <p className="mb-6 text-lg text-fg-muted">{post.description}</p>

              {/* Meta Info */}
              <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-fg-subtle">
                <div className="flex items-center gap-2">
                  <img
                    src={post.author.avatar || '/images/avatar.jpg'}
                    alt={post.author.name}
                    className="h-10 w-10 rounded-full border-2 border-ctf-primary"
                  />
                  <span className="text-fg">{post.author.name}</span>
                </div>
                <div className="h-4 w-px bg-line" />
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                </div>
                <div className="h-4 w-px bg-line" />
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>{post.readingTime}</span>
                </div>
              </div>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mb-8 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog?tag=${encodeURIComponent(tag)}`}
                      className="flex items-center gap-1 rounded-lg border border-line bg-dark-elevated px-3 py-1.5 text-xs text-fg-subtle hover:border-ctf-primary hover:text-ctf-primary transition-all"
                    >
                      <Tag size={12} />
                      {tag}
                    </Link>
                  ))}
                </div>
              )}

              {/* Cover Image */}
              {post.coverImage && (
                <div className="mb-8 overflow-hidden rounded-lg border border-line">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full object-cover"
                  />
                </div>
              )}

              {/* Share Buttons */}
              <div className="mb-8 flex items-center justify-between border-b border-line pb-6">
                <div className="flex items-center gap-2 text-sm text-fg-subtle">
                  <Share2 size={16} />
                  <span>Share this article</span>
                </div>
                <ShareButtons
                  title={post.title}
                  url={`${SITE_CONFIG.url}/blog/${post.slug}`}
                />
              </div>

              {/* Article Content */}
              <div className="prose prose-invert max-w-none">{content}</div>

              {/* Article Footer */}
              <div className="mt-12 border-t border-line pt-8">
                <ShareButtons
                  title={post.title}
                  url={`${SITE_CONFIG.url}/blog/${post.slug}`}
                  showLabel={true}
                />
              </div>
            </article>
          </ScrollReveal>

          {/* Author Bio */}
          <ScrollReveal variant="slideUp" delay={0.3}>
            <div className="card-ctf mt-8 p-6">
              <div className="flex items-start gap-4">
                <img
                  src={post.author.avatar || '/images/avatar.jpg'}
                  alt={post.author.name}
                  className="h-16 w-16 rounded-full border-2 border-ctf-primary"
                />
                <div>
                  <h3 className="mb-2 font-display text-lg text-fg">
                    Written by {post.author.name}
                  </h3>
                  <p className="text-sm text-fg-muted">
                    Full-stack engineer specializing in enterprise platforms, cybersecurity
                    education, and scalable system architecture.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <>
              <ScrollReveal variant="slideUp" delay={0.4}>
                <h2 className="mb-6 mt-12 text-center font-display text-2xl text-ctf-secondary">
                  Related Articles
                </h2>
              </ScrollReveal>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedPosts.map((relatedPost, index) => (
                  <BlogCard key={relatedPost.slug} post={relatedPost} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
