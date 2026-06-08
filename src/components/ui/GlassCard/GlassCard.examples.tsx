/**
 * GlassCard Component Examples
 *
 * This file demonstrates various usage patterns for the GlassCard component.
 * These examples can be used as reference or imported into a demo page.
 */

import GlassCard, { GlassCardHeader, GlassCardBody, GlassCardFooter } from './GlassCard'

// ==========================================
// BASIC EXAMPLES
// ==========================================

export function BasicGlassCard() {
  return (
    <GlassCard>
      <h3>Default Glass Card</h3>
      <p>This is a basic glass card with default settings.</p>
    </GlassCard>
  )
}

export function GlassCardWithBlurVariants() {
  return (
    <div className="grid gap-4">
      <GlassCard blur="sm">
        <p>Small blur (4px)</p>
      </GlassCard>

      <GlassCard blur="md">
        <p>Medium blur (8px) - Default</p>
      </GlassCard>

      <GlassCard blur="lg">
        <p>Large blur (12px)</p>
      </GlassCard>

      <GlassCard blur="xl">
        <p>Extra large blur (16px)</p>
      </GlassCard>
    </div>
  )
}

// ==========================================
// VARIANT EXAMPLES
// ==========================================

export function GlassCardVariants() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <GlassCard variant="default">
        <h4>Default Variant</h4>
        <p>Clean, minimal glass effect</p>
      </GlassCard>

      <GlassCard variant="gradient">
        <h4>Gradient Variant</h4>
        <p>Subtle RGB gradient effect</p>
      </GlassCard>

      <GlassCard variant="cyber">
        <h4>Cyber Variant</h4>
        <p>Green-tinted cyberpunk aesthetic</p>
      </GlassCard>

      <GlassCard variant="terminal">
        <h4>Terminal Variant</h4>
        <p>Monospace font with terminal feel</p>
      </GlassCard>
    </div>
  )
}

// ==========================================
// INTERACTIVE EXAMPLES
// ==========================================

export function InteractiveGlassCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <GlassCard interactive hover="glow">
        <h4>Hover Glow</h4>
        <p>Glows with green light on hover</p>
      </GlassCard>

      <GlassCard interactive hover="lift">
        <h4>Hover Lift</h4>
        <p>Lifts up slightly on hover</p>
      </GlassCard>

      <GlassCard interactive hover="scale">
        <h4>Hover Scale</h4>
        <p>Scales up on hover</p>
      </GlassCard>
    </div>
  )
}

// ==========================================
// BORDER VARIANTS
// ==========================================

export function GlassCardBorderVariants() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <GlassCard border="subtle">
        <p>Subtle border (barely visible)</p>
      </GlassCard>

      <GlassCard border="default">
        <p>Default border</p>
      </GlassCard>

      <GlassCard border="bold">
        <p>Bold border (more prominent)</p>
      </GlassCard>

      <GlassCard border="gradient">
        <p>Gradient border (animated)</p>
      </GlassCard>
    </div>
  )
}

// ==========================================
// OPACITY VARIANTS
// ==========================================

export function GlassCardOpacityVariants() {
  return (
    <div className="grid gap-4">
      <GlassCard opacity="low">
        <p>Low opacity - More transparent</p>
      </GlassCard>

      <GlassCard opacity="medium">
        <p>Medium opacity - Default</p>
      </GlassCard>

      <GlassCard opacity="high">
        <p>High opacity - More solid</p>
      </GlassCard>
    </div>
  )
}

// ==========================================
// COMPOUND COMPONENT EXAMPLE
// ==========================================

export function GlassCardWithSections() {
  return (
    <GlassCard variant="gradient" blur="lg">
      <GlassCardHeader>
        <h3 className="text-xl font-bold text-ctf-primary">Card Title</h3>
        <p className="text-sm text-fg-muted">Subtitle or description</p>
      </GlassCardHeader>

      <GlassCardBody>
        <p className="mb-4">
          This is the main content area of the glass card. It can contain
          any React components or HTML elements.
        </p>
        <ul className="list-disc list-inside space-y-2 text-fg-muted">
          <li>Feature one</li>
          <li>Feature two</li>
          <li>Feature three</li>
        </ul>
      </GlassCardBody>

      <GlassCardFooter>
        <div className="flex justify-between items-center">
          <span className="text-sm text-fg-subtle">Last updated: 2026</span>
          <button className="px-4 py-2 bg-ctf-primary text-dark rounded-md">
            Action
          </button>
        </div>
      </GlassCardFooter>
    </GlassCard>
  )
}

// ==========================================
// ANIMATED EXAMPLE
// ==========================================

export function AnimatedGlassCard() {
  return (
    <GlassCard
      variant="cyber"
      animate
      interactive
      hover="glow"
      blur="lg"
    >
      <h3>Animated Entry</h3>
      <p>This card fades in and slides up when it appears</p>
    </GlassCard>
  )
}

// ==========================================
// CUSTOM STYLED EXAMPLE
// ==========================================

export function CustomStyledGlassCard() {
  return (
    <GlassCard
      variant="gradient"
      blur="xl"
      border="gradient"
      rounded="xl"
      interactive
      hover="lift"
      className="shadow-2xl"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-ctf-primary to-ctf-secondary" />
        <div>
          <h4 className="font-bold text-ctf-primary">Custom Card</h4>
          <p className="text-sm text-fg-muted">With custom styling</p>
        </div>
      </div>
    </GlassCard>
  )
}

// ==========================================
// PROJECT CARD EXAMPLE
// ==========================================

export function ProjectGlassCard() {
  return (
    <GlassCard
      variant="cyber"
      blur="lg"
      interactive
      hover="lift"
      border="gradient"
      animate
    >
      <GlassCardHeader>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-ctf-primary mb-2">
              CyberFort CTF Platform
            </h3>
            <p className="text-sm text-fg-muted">
              Capture The Flag competition platform
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-mono bg-ctf-primary/20 text-ctf-primary rounded-full border border-ctf-primary/30">
            Active
          </span>
        </div>
      </GlassCardHeader>

      <GlassCardBody>
        <p className="text-fg-secondary mb-4">
          A modern CTF platform built with Next.js, featuring real-time
          scoring, dynamic challenges, and team collaboration tools.
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {['Next.js', 'TypeScript', 'PostgreSQL', 'Docker'].map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-mono bg-dark-muted text-fg-muted rounded border border-line"
            >
              {tech}
            </span>
          ))}
        </div>
      </GlassCardBody>

      <GlassCardFooter>
        <div className="flex gap-3">
          <button className="flex-1 px-4 py-2 bg-ctf-primary text-dark font-medium rounded-md hover:shadow-glow-green transition-all">
            View Project
          </button>
          <button className="px-4 py-2 border border-ctf-primary text-ctf-primary rounded-md hover:bg-ctf-primary hover:text-dark transition-all">
            GitHub
          </button>
        </div>
      </GlassCardFooter>
    </GlassCard>
  )
}

// ==========================================
// STATS CARD EXAMPLE
// ==========================================

export function StatsGlassCard() {
  return (
    <GlassCard
      variant="terminal"
      blur="md"
      border="bold"
      hover="scale"
      interactive
    >
      <div className="text-center">
        <div className="text-4xl font-bold text-ctf-primary mb-2">
          1,337
        </div>
        <div className="text-sm text-fg-muted uppercase tracking-wider">
          CTF Challenges Solved
        </div>
      </div>
    </GlassCard>
  )
}

// ==========================================
// GRID LAYOUT EXAMPLE
// ==========================================

export function GlassCardGrid() {
  const cards = [
    { title: 'Web Security', count: 42, color: 'text-category-web' },
    { title: 'Binary Exploitation', count: 28, color: 'text-category-pwn' },
    { title: 'Reverse Engineering', count: 35, color: 'text-category-rev' },
    { title: 'Cryptography', count: 31, color: 'text-category-crypto' },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <GlassCard
          key={card.title}
          variant="gradient"
          blur="lg"
          interactive
          hover="glow"
          animate
        >
          <div className="text-center">
            <div className={`text-3xl font-bold mb-2 ${card.color}`}>
              {card.count}
            </div>
            <div className="text-sm text-fg-muted">{card.title}</div>
          </div>
        </GlassCard>
      ))}
    </div>
  )
}
