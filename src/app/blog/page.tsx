import type { Metadata } from 'next'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'
import { getAllPosts, getBlogMetadata } from '@/lib/blog'
import BlogList from '@/components/blog/BlogList'

export const metadata: Metadata = {
  title: `Blog - ${SITE_CONFIG.name}`,
  description:
    'Technical articles on cybersecurity, full-stack development, system architecture, and DevOps best practices.',
}

export default function BlogPage() {
  const posts = getAllPosts()
  const metadata = getBlogMetadata()

  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      {/* Content */}
      <div className="container-ctf section-padding">
        {/* Page Header */}
        <ScrollReveal variant="fadeIn">
          <div className="mb-12 text-center">
            <h1 className="mb-4 font-display text-h1 uppercase text-ctf-primary">
              <span className="text-fg">$</span> cat blog.txt
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              Technical insights on cybersecurity, full-stack development, system architecture,
              and DevOps best practices from building enterprise platforms.
            </p>

            {/* Stats Bar */}
            <div className="mt-8 flex items-center justify-center gap-8 text-sm">
              <div>
                <span className="font-display text-2xl text-ctf-primary">
                  {metadata.totalPosts}
                </span>
                <span className="ml-2 text-fg-subtle">Articles</span>
              </div>
              <div className="h-8 w-px bg-line" />
              <div>
                <span className="font-display text-2xl text-ctf-secondary">
                  {metadata.categories.length}
                </span>
                <span className="ml-2 text-fg-subtle">Categories</span>
              </div>
              <div className="h-8 w-px bg-line" />
              <div>
                <span className="font-display text-2xl text-ctf-primary">
                  {metadata.tags.length}
                </span>
                <span className="ml-2 text-fg-subtle">Tags</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Blog List with Client-Side Filtering */}
        <BlogList posts={posts} metadata={metadata} />
      </div>
    </main>
  )
}
