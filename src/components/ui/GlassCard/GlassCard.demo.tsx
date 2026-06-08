/**
 * GlassCard Demo Page
 *
 * This is a demo page showcasing all GlassCard variants and features.
 * You can use this as a reference or import it into your app for testing.
 */

'use client'

import GlassCard, { GlassCardHeader, GlassCardBody, GlassCardFooter } from './GlassCard'

export default function GlassCardDemo() {
  return (
    <div className="min-h-screen bg-dark p-8 space-y-12">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-ctf-primary mb-4">
          GlassCard Component Demo
        </h1>
        <p className="text-fg-muted">
          Explore all variants, blur levels, and interactive states of the GlassCard component.
        </p>
      </div>

      {/* Variants Section */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Variants</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <GlassCard variant="default" animate>
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Default</h3>
            <p className="text-sm text-fg-muted">
              Clean, minimal glass effect with subtle transparency
            </p>
          </GlassCard>

          <GlassCard variant="gradient" animate>
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Gradient</h3>
            <p className="text-sm text-fg-muted">
              RGB gradient overlay with enhanced visuals
            </p>
          </GlassCard>

          <GlassCard variant="cyber" animate>
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Cyber</h3>
            <p className="text-sm text-fg-muted">
              Green-tinted cyberpunk aesthetic with glow
            </p>
          </GlassCard>

          <GlassCard variant="terminal" animate>
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Terminal</h3>
            <p className="text-sm text-fg-muted">
              Monospace font with terminal-style border
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Blur Levels Section */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Blur Levels</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <GlassCard blur="sm" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Small</h3>
            <p className="text-sm text-fg-muted">4px blur - Subtle effect</p>
          </GlassCard>

          <GlassCard blur="md" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Medium</h3>
            <p className="text-sm text-fg-muted">8px blur - Default</p>
          </GlassCard>

          <GlassCard blur="lg" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Large</h3>
            <p className="text-sm text-fg-muted">12px blur - Prominent</p>
          </GlassCard>

          <GlassCard blur="xl" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Extra Large</h3>
            <p className="text-sm text-fg-muted">16px blur - Maximum</p>
          </GlassCard>
        </div>
      </section>

      {/* Interactive Hover States */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Interactive Hover States</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <GlassCard variant="cyber" interactive hover="glow" blur="lg">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-ctf-primary mb-2">Hover Glow</h3>
              <p className="text-sm text-fg-muted">Glows with green light on hover</p>
            </div>
          </GlassCard>

          <GlassCard variant="gradient" interactive hover="lift" blur="lg">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-ctf-primary mb-2">Hover Lift</h3>
              <p className="text-sm text-fg-muted">Lifts up with shadow on hover</p>
            </div>
          </GlassCard>

          <GlassCard variant="default" interactive hover="scale" blur="lg">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-ctf-primary mb-2">Hover Scale</h3>
              <p className="text-sm text-fg-muted">Scales up slightly on hover</p>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Border Variants */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Border Variants</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <GlassCard border="subtle">
            <p className="text-sm text-fg-muted">Subtle Border</p>
          </GlassCard>

          <GlassCard border="default">
            <p className="text-sm text-fg-muted">Default Border</p>
          </GlassCard>

          <GlassCard border="bold">
            <p className="text-sm text-fg-muted">Bold Border</p>
          </GlassCard>

          <GlassCard border="gradient" variant="gradient">
            <p className="text-sm text-fg-muted">Gradient Border</p>
          </GlassCard>
        </div>
      </section>

      {/* Compound Components Example */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Compound Components</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard variant="cyber" blur="lg" border="gradient">
            <GlassCardHeader>
              <h3 className="text-xl font-bold text-ctf-primary">Feature Card</h3>
              <p className="text-sm text-fg-muted">With header, body, and footer</p>
            </GlassCardHeader>

            <GlassCardBody>
              <p className="text-fg-secondary mb-3">
                This demonstrates the compound component pattern with separate
                sections for header, body, and footer.
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-fg-muted">
                <li>Automatic borders between sections</li>
                <li>Consistent spacing</li>
                <li>Semantic structure</li>
              </ul>
            </GlassCardBody>

            <GlassCardFooter>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-ctf-primary text-dark rounded-md text-sm font-medium hover:shadow-glow-green transition-all">
                  Primary Action
                </button>
                <button className="px-4 py-2 border border-ctf-primary text-ctf-primary rounded-md text-sm font-medium hover:bg-ctf-primary hover:text-dark transition-all">
                  Secondary
                </button>
              </div>
            </GlassCardFooter>
          </GlassCard>

          <GlassCard variant="gradient" blur="lg" border="gradient">
            <GlassCardHeader>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-ctf-primary">Stats Card</h3>
                <span className="px-2 py-1 text-xs bg-ctf-primary/20 text-ctf-primary rounded-full border border-ctf-primary/30">
                  Live
                </span>
              </div>
            </GlassCardHeader>

            <GlassCardBody>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-ctf-primary mb-1">42</div>
                  <div className="text-xs text-fg-muted uppercase tracking-wider">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-ctf-secondary mb-1">1.3K</div>
                  <div className="text-xs text-fg-muted uppercase tracking-wider">Commits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-ctf-tertiary mb-1">87</div>
                  <div className="text-xs text-fg-muted uppercase tracking-wider">Stars</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-ctf-primary mb-1">24</div>
                  <div className="text-xs text-fg-muted uppercase tracking-wider">Forks</div>
                </div>
              </div>
            </GlassCardBody>

            <GlassCardFooter>
              <div className="text-center text-xs text-fg-subtle">
                Updated 2 minutes ago
              </div>
            </GlassCardFooter>
          </GlassCard>
        </div>
      </section>

      {/* Project Card Example */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Project Card Example</h2>
        <GlassCard
          variant="cyber"
          blur="xl"
          interactive
          hover="lift"
          border="gradient"
          animate
        >
          <GlassCardHeader>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-ctf-primary mb-2">
                  CyberFort CTF Platform
                </h3>
                <p className="text-fg-muted">
                  Modern Capture The Flag competition platform
                </p>
              </div>
              <span className="px-3 py-1 text-xs font-mono bg-status-live/20 text-status-live rounded-full border border-status-live/30">
                Active
              </span>
            </div>
          </GlassCardHeader>

          <GlassCardBody>
            <p className="text-fg-secondary mb-4">
              A comprehensive CTF platform featuring real-time scoring, dynamic
              challenge management, team collaboration tools, and advanced
              analytics. Built with modern web technologies and containerized
              infrastructure.
            </p>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-ctf-primary mb-2">Technologies:</h4>
              <div className="flex flex-wrap gap-2">
                {['Next.js 15', 'TypeScript', 'PostgreSQL', 'Docker', 'Redis', 'WebSocket'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono bg-dark-muted text-fg-muted rounded-md border border-line hover:border-ctf-primary hover:text-ctf-primary transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 p-4 bg-dark-muted/50 rounded-lg border border-line">
              <div>
                <div className="text-2xl font-bold text-ctf-primary">250+</div>
                <div className="text-xs text-fg-muted">Challenges</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-ctf-secondary">1.2K</div>
                <div className="text-xs text-fg-muted">Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-ctf-tertiary">45</div>
                <div className="text-xs text-fg-muted">Teams</div>
              </div>
            </div>
          </GlassCardBody>

          <GlassCardFooter>
            <div className="flex gap-3">
              <button className="flex-1 px-6 py-3 bg-ctf-primary text-dark font-semibold rounded-md hover:shadow-glow-green-intense transition-all">
                View Live Demo
              </button>
              <button className="px-6 py-3 border-2 border-ctf-primary text-ctf-primary font-semibold rounded-md hover:bg-ctf-primary hover:text-dark transition-all">
                View on GitHub
              </button>
            </div>
          </GlassCardFooter>
        </GlassCard>
      </section>

      {/* Opacity Levels */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Opacity Levels</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <GlassCard opacity="low" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Low Opacity</h3>
            <p className="text-sm text-fg-muted">More transparent background</p>
          </GlassCard>

          <GlassCard opacity="medium" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">Medium Opacity</h3>
            <p className="text-sm text-fg-muted">Balanced transparency (default)</p>
          </GlassCard>

          <GlassCard opacity="high" variant="gradient">
            <h3 className="text-lg font-semibold text-ctf-primary mb-2">High Opacity</h3>
            <p className="text-sm text-fg-muted">More solid background</p>
          </GlassCard>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-fg mb-6">Stats Grid Example</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Web Security', count: 42, variant: 'cyber' as const },
            { label: 'Binary Pwn', count: 28, variant: 'gradient' as const },
            { label: 'Reverse Eng', count: 35, variant: 'terminal' as const },
            { label: 'Cryptography', count: 31, variant: 'default' as const },
          ].map((stat) => (
            <GlassCard
              key={stat.label}
              variant={stat.variant}
              blur="lg"
              interactive
              hover="scale"
              animate
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-ctf-primary mb-2">
                  {stat.count}
                </div>
                <div className="text-sm text-fg-muted uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  )
}
