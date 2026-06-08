# CyberFort CTF Design System Implementation Plan

**Project:** Next.js Portfolio
**Approach:** Tailwind CSS ONLY (No SCSS modules)
**Version:** 1.0
**Date:** January 4, 2026

---

## Table of Contents

1. [Overview](#overview)
2. [Tailwind Configuration](#tailwind-configuration)
3. [CSS Variables & Theme System](#css-variables--theme-system)
4. [Typography System](#typography-system)
5. [Component Architecture](#component-architecture)
6. [Color System](#color-system)
7. [Responsive Design Strategy](#responsive-design-strategy)
8. [Dark/Light Mode](#darklight-mode)
9. [Animation System](#animation-system)
10. [Migration Strategy](#migration-strategy)
11. [Implementation Roadmap](#implementation-roadmap)
12. [Component Patterns](#component-patterns)

---

## Overview

### Current State
- Next.js 15.5.2 with Turbopack
- 10+ SCSS modules scattered across components
- Basic Tailwind CSS setup
- Framer Motion installed
- next-themes for theme switching

### Target State
- Single source of truth: `tailwind.config.ts`
- All styling via Tailwind utility classes
- CSS variables for theming in `globals.scss`
- Zero SCSS modules
- Full CyberFort CTF design system implementation

### Migration Benefits
1. **Consistency**: Single styling approach across all components
2. **Performance**: Smaller bundle size, better tree-shaking
3. **Developer Experience**: Faster development with utility-first approach
4. **Maintainability**: No context switching between CSS modules and Tailwind
5. **Theme Switching**: Built-in dark/light mode support

---

## Tailwind Configuration

### Extended `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // CTF Color System
      colors: {
        // Brand Colors - CyberFort CTF Theme
        'ctf-primary': '#00ff41',        // Matrix green
        'ctf-secondary': '#01E6DD',      // Cyan
        'ctf-tertiary': '#FE8FEB',       // Pink accent

        // Background Colors (Dark First)
        'bg-primary': '#0a0a0a',
        'bg-secondary': '#0d0d12',
        'bg-surface': '#12121a',
        'bg-elevated': '#1a1a24',
        'bg-terminal': '#0c0c0c',

        // CTF Challenge Category Colors
        'category': {
          web: '#3b82f6',           // Blue - Web Exploitation
          pwn: '#ef4444',           // Red - Binary Exploitation
          rev: '#a855f7',           // Purple - Reverse Engineering
          crypto: '#f59e0b',        // Amber - Cryptography
          forensics: '#10b981',     // Emerald - Forensics
          osint: '#06b6d4',         // Cyan - OSINT
          misc: '#8b5cf6',          // Violet - Miscellaneous
        },

        // Difficulty Level Colors
        'difficulty': {
          beginner: '#22c55e',      // Green
          intermediate: '#f59e0b',  // Orange
          advanced: '#f97316',      // Dark Orange
          expert: '#dc2626',        // Red
        },

        // Status Colors
        'status': {
          solved: '#22c55e',        // Green
          attempted: '#f59e0b',     // Orange
          locked: '#6b7280',        // Gray
          live: '#ef4444',          // Red
          upcoming: '#3b82f6',      // Blue
          ended: '#6b7280',         // Gray
        },

        // Text Colors (Semantic)
        'text': {
          primary: '#ffffff',
          secondary: '#c5c9d3',
          tertiary: '#9ca3af',
          muted: '#6b7280',
          success: '#22c55e',
          error: '#ef4444',
          warning: '#f59e0b',
        },

        // Border Colors
        'border': {
          subtle: 'rgba(255, 255, 255, 0.06)',
          default: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(255, 255, 255, 0.12)',
          focus: 'rgba(0, 255, 65, 0.5)',
        },

        // Web3 Specific (for portfolio)
        'web3': {
          ethereum: '#627EEA',
          bitcoin: '#F7931A',
          solana: '#14F195',
        },
      },

      // Typography
      fontFamily: {
        display: ['Orbitron', 'Tomorrow', 'Chakra Petch', 'sans-serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },

      fontSize: {
        'hero': 'clamp(2.5rem, 6vw, 4rem)',
        'h1': 'clamp(2rem, 4vw, 3rem)',
        'h2': 'clamp(1.5rem, 3vw, 2rem)',
        'h3': 'clamp(1.25rem, 2vw, 1.5rem)',
        'body': 'clamp(0.875rem, 1vw, 1rem)',
        'terminal': '0.875rem',
      },

      // Spacing (CTF specific)
      spacing: {
        '18': '4.5rem',
        '112': '28rem',
        '128': '32rem',
      },

      // Border Radius
      borderRadius: {
        'ctf': '12px',
        'ctf-sm': '8px',
        'ctf-lg': '20px',
      },

      // Box Shadow (Glow Effects)
      boxShadow: {
        'glow-green': '0 0 20px rgba(0, 255, 65, 0.3)',
        'glow-green-intense': '0 0 40px rgba(0, 255, 65, 0.6)',
        'glow-cyan': '0 0 20px rgba(1, 230, 221, 0.3)',
        'glow-red': '0 0 20px rgba(239, 68, 68, 0.4)',
        'glow-card': '0 10px 30px rgba(0, 0, 0, 0.3)',
      },

      // Background Images (Gradients)
      backgroundImage: {
        'gradient-matrix': 'linear-gradient(135deg, #00ff41 0%, #00cc33 100%)',
        'gradient-cyber': 'linear-gradient(135deg, #01E6DD 0%, #FE8FEB 100%)',
        'gradient-card': 'linear-gradient(135deg, #12121a 0%, #1a1a24 100%)',
        'gradient-text-cyber': 'linear-gradient(90deg, #00ff41, #01E6DD, #FE8FEB)',
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },

      // Animations
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient-shift': 'gradientShift 3s ease infinite',
        'matrix-rain': 'matrixRain 2s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },

      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 255, 65, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 255, 65, 0.6)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        matrixRain: {
          '0%': { transform: 'translateY(0%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },

      // Backdrop Blur
      backdropBlur: {
        'xs': '2px',
      },

      // Screens (Comprehensive Breakpoints)
      screens: {
        'xs': '480px',      // Small phones
        'sm': '640px',      // Large phones (landscape), tablets (portrait)
        'md': '768px',      // Tablets
        'lg': '1024px',     // iPad Pro (portrait), small laptops
        'xl': '1280px',     // 14" laptops - MacBook Air/Pro 13"
        'xxl': '1440px',    // 15" laptops - MacBook Pro 14"/15"
        'xxxl': '1680px',   // 16" laptops - MacBook Pro 16"
        'ultra': '1920px',  // Full HD+ displays, iMacs
      },
    },
  },
  plugins: [
    // Add custom utilities
    function({ addUtilities }) {
      const newUtilities = {
        '.text-glow-green': {
          textShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
        },
        '.text-glow-cyan': {
          textShadow: '0 0 10px rgba(1, 230, 221, 0.5)',
        },
        '.glass-effect': {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        '.terminal-border': {
          border: '1px solid rgba(0, 255, 65, 0.3)',
          boxShadow: '0 0 20px rgba(0, 255, 65, 0.1)',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}

export default config
```

---

## CSS Variables & Theme System

### Updated `globals.scss`

```scss
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  // Import Google Fonts
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    // CTF Primary Colors
    --ctf-primary: #00ff41;
    --ctf-primary-rgb: 0, 255, 65;
    --ctf-secondary: #01E6DD;
    --ctf-secondary-rgb: 1, 230, 221;
    --ctf-tertiary: #FE8FEB;
    --ctf-tertiary-rgb: 254, 143, 235;

    // Background Colors (Light Theme)
    --bg-primary: #ffffff;
    --bg-secondary: #f9fafb;
    --bg-surface: #f3f4f6;
    --bg-elevated: #e5e7eb;
    --bg-terminal: #f9fafb;

    // Text Colors (Light Theme)
    --text-primary: #111827;
    --text-secondary: #4b5563;
    --text-tertiary: #6b7280;
    --text-muted: #9ca3af;

    // Border Colors (Light Theme)
    --border-subtle: rgba(0, 0, 0, 0.06);
    --border-default: rgba(0, 0, 0, 0.08);
    --border-hover: rgba(0, 0, 0, 0.12);
    --border-focus: rgba(0, 255, 65, 0.5);

    // Gradients
    --gradient-primary: linear-gradient(135deg, #00ff41 0%, #00cc33 100%);
    --gradient-secondary: linear-gradient(135deg, #01E6DD 0%, #0099ff 100%);
    --gradient-cyber: linear-gradient(135deg, #01E6DD 0%, #FE8FEB 100%);

    // Spacing
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
    --space-12: 3rem;
    --space-16: 4rem;

    // Radius
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    --radius-xl: 16px;
    --radius-full: 9999px;
  }

  // Dark Theme (Default for CTF)
  .dark {
    --bg-primary: #0a0a0a;
    --bg-secondary: #0d0d12;
    --bg-surface: #12121a;
    --bg-elevated: #1a1a24;
    --bg-terminal: #0c0c0c;

    --text-primary: #ffffff;
    --text-secondary: #c5c9d3;
    --text-tertiary: #9ca3af;
    --text-muted: #6b7280;

    --border-subtle: rgba(255, 255, 255, 0.06);
    --border-default: rgba(255, 255, 255, 0.08);
    --border-hover: rgba(255, 255, 255, 0.12);
    --border-focus: rgba(0, 255, 65, 0.5);
  }

  // Base Styles
  html {
    box-sizing: border-box;
    scroll-behavior: smooth;
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  body {
    @apply bg-bg-primary text-text-primary;
    font-family: theme('fontFamily.body');
    line-height: 1.6;
    overflow-x: hidden;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  // Scrollbar Styling
  ::-webkit-scrollbar {
    @apply w-2;
  }

  ::-webkit-scrollbar-track {
    @apply bg-bg-secondary;
  }

  ::-webkit-scrollbar-thumb {
    @apply bg-ctf-primary rounded;
  }

  ::-webkit-scrollbar-thumb:hover {
    @apply bg-ctf-secondary;
  }

  // Selection
  ::selection {
    @apply bg-ctf-primary text-bg-primary;
  }

  ::-moz-selection {
    @apply bg-ctf-primary text-bg-primary;
  }
}

@layer components {
  // Container Utilities
  .container-ctf {
    @apply w-full mx-auto px-4 sm:px-6 lg:px-8;
    max-width: 1400px;
  }

  .container-narrow {
    @apply container-ctf;
    max-width: 960px;
  }

  // Section Spacing
  .section-padding {
    @apply py-12 md:py-16 lg:py-20;
  }

  // Text Gradient Effect
  .text-gradient-cyber {
    @apply bg-gradient-text-cyber bg-clip-text text-transparent;
    background-size: 200% 200%;
    animation: gradientShift 3s ease infinite;
  }

  // Glass Effect Card
  .card-glass {
    @apply bg-white/5 backdrop-blur-sm border border-white/10;
  }

  // CTF Card Style
  .card-ctf {
    @apply bg-bg-surface/80 backdrop-blur-sm border border-border-subtle rounded-ctf;
    @apply hover:border-border-hover transition-all duration-300;
  }

  // Terminal Style
  .terminal {
    @apply bg-bg-terminal border border-ctf-primary/30 rounded-ctf;
    @apply font-mono text-sm text-text-secondary;
  }

  // Glow Button Effect
  .btn-glow {
    @apply relative overflow-hidden;

    &::before {
      content: '';
      @apply absolute inset-0 opacity-0 transition-opacity duration-300;
      @apply bg-gradient-matrix blur-lg;
    }

    &:hover::before {
      @apply opacity-70;
    }
  }
}

@layer utilities {
  // Flex utilities
  .flex-center {
    @apply flex items-center justify-center;
  }

  .flex-between {
    @apply flex items-center justify-between;
  }

  // Animation utilities
  .animate-on-scroll {
    @apply opacity-0 translate-y-8 transition-all duration-700;

    &.in-view {
      @apply opacity-100 translate-y-0;
    }
  }

  // Hover lift effect
  .hover-lift {
    @apply transition-transform duration-200 hover:-translate-y-1;
  }

  // Cyber border effect
  .cyber-border {
    @apply relative;

    &::before {
      content: '';
      @apply absolute inset-0 rounded-inherit border border-ctf-primary/30;
      @apply opacity-0 transition-opacity duration-300;
    }

    &:hover::before {
      @apply opacity-100;
    }
  }
}
```

---

## Typography System

### Font Loading Strategy

**Using `next/font/google` in `app/layout.tsx`:**

```typescript
import { Inter, Orbitron, JetBrains_Mono } from 'next/font/google'

// Primary font (body text)
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

// Display font (headings, titles)
const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-orbitron',
  display: 'swap',
})

// Monospace font (code, terminal)
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}
    >
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

### Typography Utility Classes

```typescript
// Create: src/styles/typography.ts
export const typography = {
  // Hero Titles
  hero: "font-display text-hero font-bold leading-tight uppercase tracking-tight",

  // Page Titles
  h1: "font-display text-h1 font-semibold leading-tight uppercase",
  h2: "font-body text-h2 font-semibold leading-snug",
  h3: "font-body text-h3 font-semibold leading-snug",

  // Challenge Title
  challengeTitle: "font-body text-xl md:text-2xl font-semibold leading-snug",

  // Body Text
  body: "font-body text-body leading-relaxed",
  bodyLarge: "font-body text-lg leading-relaxed",
  bodySmall: "font-body text-sm leading-normal",

  // Terminal/Code
  terminal: "font-mono text-terminal leading-normal",
  code: "font-mono text-sm bg-bg-terminal px-1.5 py-0.5 rounded border border-border-subtle",

  // Flag Display
  flag: "font-mono text-base font-medium text-ctf-primary bg-ctf-primary/10 px-3 py-1 rounded border border-ctf-primary/30",
}
```

---

## Component Architecture

### Component Structure

```
src/
├── components/
│   ├── atoms/              # Basic building blocks
│   │   ├── Button/
│   │   │   └── Button.tsx
│   │   ├── Badge/
│   │   │   └── Badge.tsx
│   │   ├── Input/
│   │   │   └── Input.tsx
│   │   └── ...
│   │
│   ├── molecules/          # Combinations of atoms
│   │   ├── CategoryBadge/
│   │   │   └── CategoryBadge.tsx
│   │   ├── DifficultyBadge/
│   │   │   └── DifficultyBadge.tsx
│   │   ├── StatCard/
│   │   │   └── StatCard.tsx
│   │   └── ...
│   │
│   ├── organisms/          # Complex components
│   │   ├── ChallengeCard/
│   │   │   └── ChallengeCard.tsx
│   │   ├── Leaderboard/
│   │   │   └── Leaderboard.tsx
│   │   ├── TerminalOutput/
│   │   │   └── TerminalOutput.tsx
│   │   └── ...
│   │
│   ├── sections/           # Page sections
│   │   ├── Hero/
│   │   │   └── Hero.tsx
│   │   ├── Projects/
│   │   │   └── Projects.tsx
│   │   └── ...
│   │
│   └── layout/             # Layout components
│       ├── Header/
│       │   └── Header.tsx
│       ├── Footer/
│       │   └── Footer.tsx
│       └── ...
│
├── lib/
│   ├── utils.ts            # Utility functions (cn, etc.)
│   └── constants.ts        # Colors, categories, etc.
│
└── styles/
    ├── globals.scss        # Global styles + CSS variables
    └── typography.ts       # Typography constants
```

### Composition Pattern

**All components use Tailwind classes ONLY:**

```tsx
// ✅ CORRECT - Pure Tailwind
export const Button = ({ variant = 'primary', size = 'medium', children }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-all duration-200"

  const variantClasses = {
    primary: "bg-gradient-matrix text-bg-primary shadow-glow-green hover:shadow-glow-green-intense",
    secondary: "bg-gradient-cyber text-bg-primary shadow-glow-cyan",
    outline: "border-2 border-ctf-primary text-ctf-primary hover:bg-ctf-primary hover:text-bg-primary",
    ghost: "text-text-secondary hover:bg-bg-secondary hover:text-ctf-primary"
  }

  const sizeClasses = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg"
  }

  return (
    <button className={cn(baseClasses, variantClasses[variant], sizeClasses[size])}>
      {children}
    </button>
  )
}

// ❌ WRONG - Don't use CSS modules
import styles from './Button.module.scss'
```

---

## Color System

### Category Colors Implementation

```typescript
// src/lib/constants.ts
export const CATEGORY_COLORS = {
  web: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/20',
    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]',
  },
  pwn: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/20',
    glow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]',
  },
  rev: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/20',
    glow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]',
  },
  crypto: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    border: 'border-amber-500/20',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
  },
  forensics: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/20',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
  },
  osint: {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    border: 'border-cyan-500/20',
    glow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]',
  },
  misc: {
    bg: 'bg-violet-500/10',
    text: 'text-violet-400',
    border: 'border-violet-500/20',
    glow: 'shadow-[0_0_20px_rgba(139,92,246,0.3)]',
  },
} as const

export const DIFFICULTY_COLORS = {
  beginner: {
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/20',
  },
  intermediate: {
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/20',
  },
  advanced: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/20',
  },
  expert: {
    bg: 'bg-red-600/20',
    text: 'text-red-500',
    border: 'border-red-600/30',
  },
} as const
```

### Usage Example

```tsx
import { CATEGORY_COLORS } from '@/lib/constants'

export const CategoryBadge = ({ category }: { category: keyof typeof CATEGORY_COLORS }) => {
  const colors = CATEGORY_COLORS[category]

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border",
      colors.bg,
      colors.text,
      colors.border
    )}>
      {category.toUpperCase()}
    </span>
  )
}
```

---

## Responsive Design Strategy

### Breakpoint Strategy

```typescript
// Mobile-first approach
const responsive = {
  mobile: "max-w-xs sm:max-w-sm",
  tablet: "md:max-w-md lg:max-w-lg",
  laptop: "xl:max-w-xl xxl:max-w-2xl",
  desktop: "xxxl:max-w-4xl ultra:max-w-6xl",
}

// Grid patterns
const grids = {
  // Challenge Grid
  challengeGrid: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ultra:grid-cols-4 gap-6",

  // Stats Grid
  statsGrid: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4",

  // 2-column layout
  twoCol: "grid grid-cols-1 lg:grid-cols-2 gap-8",
}
```

### Responsive Component Example

```tsx
export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="container-ctf">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Section */}
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold">
              CyberFort Arena
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0">
              Master cybersecurity through hands-on CTF challenges
            </p>

            {/* Buttons - Stack on mobile, inline on desktop */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="primary" size="large">Start Hacking</Button>
              <Button variant="outline" size="large">View Challenges</Button>
            </div>
          </div>

          {/* Visual Section - Hide on mobile, show on tablet+ */}
          <div className="hidden md:block">
            {/* 3D graphics, images, etc. */}
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## Dark/Light Mode

### Theme Toggle Component

```tsx
'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className={cn(
        "relative flex items-center justify-center w-12 h-12",
        "rounded-lg border border-border-default",
        "bg-bg-secondary hover:bg-bg-surface",
        "transition-all duration-200",
        "hover:border-border-hover"
      )}
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
    </button>
  )
}
```

### Theme Provider Setup

```tsx
// app/providers.tsx
'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"  // CTF theme defaults to dark
      enableSystem={false}
      storageKey="cyberfort-theme"
    >
      {children}
    </NextThemesProvider>
  )
}

// app/layout.tsx
import { Providers } from './providers'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

---

## Animation System

### Framer Motion Integration

```tsx
// components/animations/ScrollReveal.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  className?: string
}

export const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  className = ''
}: ScrollRevealProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const directionOffsets = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 }
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...directionOffsets[direction]
      }}
      animate={isInView ? {
        opacity: 1,
        x: 0,
        y: 0
      } : {}}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {children}
    </motion.div>
  )
}
```

### Animation Variants

```typescript
// lib/animation-variants.ts
import { Variants } from 'framer-motion'

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

export const scaleIn: Variants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30
    }
  }
}
```

---

## Migration Strategy

### Step-by-Step Migration Process

#### Phase 1: Setup (Day 1)
- [ ] Update `tailwind.config.ts` with CyberFort design tokens
- [ ] Update `globals.scss` with CSS variables
- [ ] Setup font loading with `next/font/google`
- [ ] Install `next-themes` and configure providers
- [ ] Create utility functions (`lib/utils.ts`, `lib/constants.ts`)

#### Phase 2: Atoms (Day 2-3)
Replace SCSS modules one by one:

**Before (Button.module.scss):**
```scss
.button {
  position: relative;
  display: inline-flex;
  align-items: center;
  // ... 50+ lines
}
```

**After (Button.tsx):**
```tsx
export const Button = ({ variant, size, children }) => {
  return (
    <button className={cn(
      "inline-flex items-center justify-center rounded-md font-medium transition-all",
      variant === 'primary' && "bg-gradient-matrix text-bg-primary shadow-glow-green",
      size === 'large' && "px-8 py-4 text-lg"
    )}>
      {children}
    </button>
  )
}
```

**Files to migrate:**
1. `Button/Button.module.scss` → Tailwind in `Button.tsx`
2. `ThemeToggle/ThemeToggle.module.scss` → Tailwind in `ThemeToggle.tsx`
3. Other atom components

#### Phase 3: Molecules & Organisms (Day 4-5)
- [ ] Migrate `Hero/Hero.module.scss` → Tailwind classes
- [ ] Migrate `Projects/Projects.module.scss` → Tailwind classes
- [ ] Migrate `About/About.module.scss` → Tailwind classes
- [ ] Migrate `Contact/Contact.module.scss` → Tailwind classes

#### Phase 4: Layout (Day 6)
- [ ] Migrate `Header/Header.module.scss` → Tailwind classes
- [ ] Migrate `Footer/Footer.module.scss` → Tailwind classes
- [ ] Migrate `FloatingElements/FloatingElements.module.scss` → Tailwind classes

#### Phase 5: Cleanup (Day 7)
- [ ] Delete all `.module.scss` files
- [ ] Remove SCSS imports from components
- [ ] Delete `src/styles/variables.scss` (now in tailwind.config.ts)
- [ ] Test all components in both themes
- [ ] Verify responsive behavior

### Migration Checklist per Component

For each component being migrated:

1. **Analyze SCSS Module**
   - List all class names
   - Identify responsive breakpoints
   - Note animations/transitions
   - Check theme-specific styles

2. **Convert to Tailwind**
   - Map SCSS variables to Tailwind classes
   - Use `cn()` utility for conditional classes
   - Extract repeated patterns to constants
   - Use `className` composition

3. **Test**
   - Visual regression testing
   - Test in both light/dark themes
   - Test on mobile, tablet, desktop
   - Verify animations work

4. **Delete SCSS Module**
   - Remove `.module.scss` file
   - Remove SCSS import from component
   - Commit changes

---

## Implementation Roadmap

### Week 1: Foundation
**Days 1-2: Configuration**
- [ ] Update Tailwind config with CTF design tokens
- [ ] Setup CSS variables in globals.scss
- [ ] Configure fonts (Inter, Orbitron, JetBrains Mono)
- [ ] Setup theme provider (next-themes)
- [ ] Create utility functions and constants

**Days 3-5: Core Atoms**
- [ ] Migrate Button component
- [ ] Migrate Input component
- [ ] Create Badge component (new)
- [ ] Create CategoryBadge component (new)
- [ ] Create DifficultyBadge component (new)
- [ ] Migrate ThemeToggle component

**Days 6-7: Testing & Documentation**
- [ ] Test all atoms in both themes
- [ ] Document component usage
- [ ] Create Storybook stories (optional)

### Week 2: Sections & Layout
**Days 1-3: Hero Section**
- [ ] Migrate Hero.module.scss to Tailwind
- [ ] Implement responsive layout
- [ ] Add scroll reveal animations
- [ ] Test on all screen sizes

**Days 4-5: Other Sections**
- [ ] Migrate Projects section
- [ ] Migrate About section
- [ ] Migrate Contact section
- [ ] Add consistent spacing and animations

**Days 6-7: Layout Components**
- [ ] Migrate Header component
- [ ] Migrate Footer component
- [ ] Implement sticky navigation
- [ ] Add mobile menu

### Week 3: Polish & Advanced Features
**Days 1-3: CTF-Specific Components**
- [ ] Create ChallengeCard component
- [ ] Create Leaderboard component
- [ ] Create TerminalOutput component
- [ ] Create EventCountdown component

**Days 4-5: Animations**
- [ ] Implement scroll-triggered animations
- [ ] Add hover effects
- [ ] Create loading states
- [ ] Add page transitions

**Days 6-7: Final Cleanup**
- [ ] Delete all SCSS modules
- [ ] Remove unused dependencies
- [ ] Performance audit
- [ ] Accessibility audit
- [ ] Cross-browser testing

---

## Component Patterns

### 1. Challenge Card Pattern

```tsx
// components/organisms/ChallengeCard.tsx
'use client'

import { motion } from 'framer-motion'
import { Lock, Users, Trophy } from 'lucide-react'
import { CATEGORY_COLORS, DIFFICULTY_COLORS } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface ChallengeCardProps {
  id: string
  title: string
  category: keyof typeof CATEGORY_COLORS
  difficulty: keyof typeof DIFFICULTY_COLORS
  points: number
  solves: number
  isSolved: boolean
  isLocked: boolean
  description: string
}

export const ChallengeCard = ({
  title,
  category,
  difficulty,
  points,
  solves,
  isSolved,
  isLocked,
  description
}: ChallengeCardProps) => {
  const categoryColors = CATEGORY_COLORS[category]
  const difficultyColors = DIFFICULTY_COLORS[difficulty]

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <div className={cn(
        "group relative overflow-hidden cursor-pointer rounded-ctf",
        "bg-bg-surface/80 backdrop-blur-sm border border-border-subtle",
        "hover:border-border-hover transition-all duration-300",
        isSolved && "ring-2 ring-status-solved/30",
        isLocked && "opacity-60 cursor-not-allowed"
      )}>
        {/* Locked Overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
            <Lock className="w-8 h-8 text-gray-400" />
          </div>
        )}

        {/* Content */}
        <div className="p-6 relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-text-primary truncate mb-2">
                {title}
              </h3>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <span className={cn(
                  "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border",
                  categoryColors.bg,
                  categoryColors.text,
                  categoryColors.border
                )}>
                  {category.toUpperCase()}
                </span>

                <span className={cn(
                  "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border",
                  difficultyColors.bg,
                  difficultyColors.text,
                  difficultyColors.border
                )}>
                  {difficulty.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Points */}
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 text-lg font-bold text-ctf-primary font-mono">
                <Trophy className="w-4 h-4" />
                {points}
              </div>
              {isSolved && (
                <span className="text-xs text-status-solved mt-1">SOLVED</span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-text-tertiary line-clamp-2 mb-3">
            {description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-text-muted">
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>{solves} solves</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
```

### 2. Hero Section Pattern

```tsx
// components/sections/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/atoms/Button'
import { ScrollReveal } from '@/components/animations/ScrollReveal'

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5 bg-[url('/grid.svg')] bg-repeat" />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-ctf-primary/30 to-ctf-secondary/10 rounded-full blur-[120px]"
        />
      </div>

      {/* Content */}
      <div className="container-ctf relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Section */}
          <div className="space-y-6 text-center lg:text-left">
            <ScrollReveal direction="up">
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className={cn(
                  "font-display font-bold uppercase",
                  "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl",
                  "text-gradient-cyber"
                )}
              >
                CyberFort Arena
              </motion.h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0">
                Master cybersecurity through hands-on CTF challenges.
                Compete, learn, and climb the leaderboard.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="primary" size="large">
                  Start Hacking
                </Button>
                <Button variant="outline" size="large">
                  View Challenges
                </Button>
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal direction="up" delay={0.6}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
                {[
                  { number: '10K+', label: 'Players' },
                  { number: '500+', label: 'Challenges' },
                  { number: '100+', label: 'Events' },
                  { number: '<10s', label: 'Deploy Time' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold text-ctf-primary font-mono mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-text-tertiary">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Visual Section - Placeholder for 3D graphics */}
          <div className="hidden lg:block relative h-[500px]">
            {/* Add 3D components or images here */}
          </div>
        </div>
      </div>
    </section>
  )
}
```

### 3. Button Component Pattern

```tsx
// components/atoms/Button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  isLoading?: boolean
  icon?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'medium',
    isLoading = false,
    icon,
    children,
    className,
    disabled,
    ...props
  }, ref) => {
    const baseClasses = cn(
      "inline-flex items-center justify-center gap-2",
      "rounded-md font-medium transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:ring-ctf-primary focus:ring-offset-2",
      "disabled:opacity-50 disabled:cursor-not-allowed"
    )

    const variantClasses = {
      primary: cn(
        "bg-gradient-matrix text-bg-primary",
        "shadow-glow-green hover:shadow-glow-green-intense",
        "hover:-translate-y-0.5 active:translate-y-0"
      ),
      secondary: cn(
        "bg-gradient-cyber text-bg-primary",
        "shadow-glow-cyan",
        "hover:-translate-y-0.5 active:translate-y-0"
      ),
      outline: cn(
        "border-2 border-ctf-primary text-ctf-primary",
        "hover:bg-ctf-primary hover:text-bg-primary",
        "hover:shadow-glow-green"
      ),
      ghost: cn(
        "text-text-secondary",
        "hover:bg-bg-secondary hover:text-ctf-primary"
      ),
    }

    const sizeClasses = {
      small: "px-4 py-2 text-sm min-h-[36px]",
      medium: "px-6 py-3 text-base min-h-[44px]",
      large: "px-8 py-4 text-lg min-h-[52px]",
    }

    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : icon ? (
          icon
        ) : null}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
```

---

## Summary

### Key Decisions

1. **No SCSS Modules**: All styling via Tailwind utility classes
2. **CSS Variables**: Theme tokens in `globals.scss`, referenced in Tailwind config
3. **Component Composition**: Use `cn()` utility for conditional classes
4. **Responsive**: Mobile-first approach with comprehensive breakpoints
5. **Theming**: next-themes with dark mode as default
6. **Fonts**: next/font/google for optimal loading
7. **Animations**: Framer Motion for complex animations, Tailwind for simple ones

### Benefits of This Approach

✅ **Consistency**: Single source of truth for all styles
✅ **Performance**: Smaller bundle, better tree-shaking
✅ **DX**: IntelliSense, no context switching
✅ **Maintainability**: Easier to update design tokens
✅ **Type Safety**: TypeScript for component props
✅ **Accessibility**: Built-in focus states, semantic HTML
✅ **Responsive**: Mobile-first, comprehensive breakpoints
✅ **Themeable**: Easy dark/light mode switching

### Next Steps

1. **Review this plan** with the team
2. **Start with Phase 1** (Tailwind config + globals.scss)
3. **Migrate one component** as a proof of concept
4. **Iterate** based on learnings
5. **Scale** the migration across all components

---

**Document Version:** 1.0
**Last Updated:** January 4, 2026
**Author:** CyberFort Design System Team
**Status:** Ready for Implementation
