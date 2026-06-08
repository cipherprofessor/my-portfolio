import type { Metadata } from 'next'
import { ExternalLink } from 'lucide-react'
import * as Icons from 'lucide-react'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal, FadeIn } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'
import usesData from '@/data/uses.json'

export const metadata: Metadata = {
  title: `Uses - ${SITE_CONFIG.name}`,
  description: 'Tools, hardware, and software I use for development. My complete setup including IDE, frameworks, productivity apps, and terminal configuration.',
}

interface UsesItem {
  name: string
  description: string
  url: string
  image?: string
  affiliateLink?: string | null
  reason: string
  featured?: boolean
}

interface UsesCategory {
  name: string
  icon: string
  description: string
  items: UsesItem[]
}

export default function UsesPage() {
  const categories = usesData.categories as UsesCategory[]

  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      <div className="container-ctf section-padding">
        {/* Hero Section */}
        <ScrollReveal variant="fadeIn">
          <div className="mb-16 text-center">
            <h1 className="mb-4 font-display text-h1 uppercase text-ctf-primary">
              $ ls ~/uses/
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              A comprehensive list of the tools, hardware, and software I use daily for development, design, and productivity.
            </p>
          </div>
        </ScrollReveal>

        {/* Categories */}
        <div className="space-y-16">
          {categories.map((category, categoryIndex) => {
            const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string; size?: number }>

            return (
              <ScrollReveal key={category.name} variant="slideUp" delay={categoryIndex * 0.1}>
                <section className="card-ctf p-8">
                  {/* Category Header */}
                  <div className="mb-8 flex items-center gap-4">
                    {IconComponent && (
                      <IconComponent className="text-ctf-primary" size={32} />
                    )}
                    <div>
                      <h2 className="font-display text-h2 text-ctf-secondary">
                        {category.name}
                      </h2>
                      <p className="text-sm text-fg-muted">{category.description}</p>
                    </div>
                  </div>

                  {/* Items Grid */}
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((item, itemIndex) => (
                      <FadeIn key={item.name} delay={categoryIndex * 0.1 + itemIndex * 0.05}>
                        <div
                          className={`group relative flex h-full flex-col rounded-lg border p-6 transition-all duration-300 hover:-translate-y-1 ${
                            item.featured
                              ? 'border-ctf-primary bg-ctf-primary/5 shadow-glow-green'
                              : 'border-line bg-dark-surface/50 hover:border-ctf-primary/50'
                          }`}
                        >
                          {/* Featured Badge */}
                          {item.featured && (
                            <div className="absolute -right-2 -top-2 rounded-full bg-ctf-primary px-3 py-1 text-xs font-bold text-dark">
                              ⭐ Featured
                            </div>
                          )}

                          {/* Item Header */}
                          <div className="mb-3">
                            <h3 className="font-display text-lg text-fg group-hover:text-ctf-primary transition-colors">
                              {item.name}
                            </h3>
                            <p className="text-sm text-fg-muted">{item.description}</p>
                          </div>

                          {/* Reason */}
                          <div className="mb-4 flex-1 rounded border-l-2 border-ctf-secondary/30 bg-dark-elevated/50 p-3">
                            <p className="text-xs font-mono text-fg-subtle">
                              <span className="text-ctf-secondary">Why: </span>
                              {item.reason}
                            </p>
                          </div>

                          {/* Link */}
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-ctf-primary hover:text-ctf-secondary transition-colors"
                          >
                            <span>Learn more</span>
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      </FadeIn>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Footer Note */}
        <ScrollReveal variant="fadeIn" delay={0.8}>
          <div className="mt-16 rounded-lg border border-ctf-primary/20 bg-ctf-primary/5 p-6 text-center">
            <p className="font-mono text-sm text-fg-muted">
              <span className="text-ctf-primary">Note: </span>
              This list is constantly evolving as I discover new tools and refine my workflow.
              Last updated: <span className="text-ctf-secondary">January 2026</span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </main>
  )
}
