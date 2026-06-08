/**
 * CyberFort CTF Design System Constants
 * All color codes, categories, and configuration constants
 */

// =============================================================================
// COLORS
// =============================================================================

export const COLORS = {
  // Primary Brand Colors
  primary: '#00ff41',      // Matrix green
  secondary: '#01E6DD',    // Cyan
  tertiary: '#FE8FEB',     // Pink accent

  // Background Colors (Dark Theme)
  bgPrimary: '#0a0a0a',
  bgSecondary: '#0d0d12',
  bgSurface: '#12121a',
  bgElevated: '#1a1a24',
  bgTerminal: '#0c0c0c',

  // Text Colors
  textPrimary: '#ffffff',
  textSecondary: '#c5c9d3',
  textTertiary: '#9ca3af',
  textMuted: '#6b7280',

  // Web3 Colors
  ethereum: '#627EEA',
  bitcoin: '#F7931A',
  solana: '#14F195',
} as const

// =============================================================================
// CATEGORY COLORS (for projects, skills, etc.)
// =============================================================================

export const CATEGORY_COLORS = {
  web: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/20',
    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]',
    hex: '#3b82f6',
  },
  blockchain: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/20',
    glow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]',
    hex: '#a855f7',
  },
  backend: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/20',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    hex: '#10b981',
  },
  frontend: {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    border: 'border-cyan-500/20',
    glow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]',
    hex: '#06b6d4',
  },
  fullstack: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    border: 'border-amber-500/20',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
    hex: '#f59e0b',
  },
  ai: {
    bg: 'bg-pink-500/10',
    text: 'text-pink-400',
    border: 'border-pink-500/20',
    glow: 'shadow-[0_0_20px_rgba(236,72,153,0.3)]',
    hex: '#ec4899',
  },
  devops: {
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/20',
    glow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]',
    hex: '#f97316',
  },
  mobile: {
    bg: 'bg-violet-500/10',
    text: 'text-violet-400',
    border: 'border-violet-500/20',
    glow: 'shadow-[0_0_20px_rgba(139,92,246,0.3)]',
    hex: '#8b5cf6',
  },
} as const

// =============================================================================
// DIFFICULTY LEVELS
// =============================================================================

export const DIFFICULTY_COLORS = {
  beginner: {
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/20',
    hex: '#22c55e',
  },
  intermediate: {
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/20',
    hex: '#f59e0b',
  },
  advanced: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/20',
    hex: '#f97316',
  },
  expert: {
    bg: 'bg-red-600/20',
    text: 'text-red-500',
    border: 'border-red-600/30',
    hex: '#dc2626',
  },
} as const

// =============================================================================
// STATUS COLORS
// =============================================================================

export const STATUS_COLORS = {
  completed: {
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/20',
    hex: '#22c55e',
  },
  'in-progress': {
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/20',
    hex: '#f59e0b',
  },
  planned: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/20',
    hex: '#3b82f6',
  },
  archived: {
    bg: 'bg-gray-500/10',
    text: 'text-gray-400',
    border: 'border-gray-500/20',
    hex: '#6b7280',
  },
} as const

// =============================================================================
// TYPOGRAPHY
// =============================================================================

export const TYPOGRAPHY = {
  // Hero Titles
  hero: 'font-display text-hero font-bold leading-tight uppercase tracking-tight',

  // Page Titles
  h1: 'font-display text-h1 font-semibold leading-tight uppercase',
  h2: 'font-body text-h2 font-semibold leading-snug',
  h3: 'font-body text-h3 font-semibold leading-snug',

  // Body Text
  body: 'font-body text-body leading-relaxed',
  bodyLarge: 'font-body text-lg leading-relaxed',
  bodySmall: 'font-body text-sm leading-normal',

  // Terminal/Code
  terminal: 'font-mono text-terminal leading-normal',
  code: 'font-mono text-sm bg-dark-terminal px-1.5 py-0.5 rounded border border-line-subtle',
} as const

// =============================================================================
// NAVIGATION
// =============================================================================

export const NAV_ITEMS = [
  { label: 'Home', href: '/', command: 'cd ~' },
  { label: 'About', href: '/about', command: 'cat about.txt' },
  { label: 'Projects', href: '/projects', command: 'ls projects/' },
  { label: 'Skills', href: '/skills', command: 'cat skills.json' },
  { label: 'Experience', href: '/experience', command: 'cat experience.log' },
  { label: 'Blog', href: '/blog', command: 'cat blog/*.mdx' },
  { label: 'Now', href: '/now', command: 'cat now.txt' },
  { label: 'Uses', href: '/uses', command: 'ls ~/uses/' },
  { label: 'Contact', href: '/contact', command: 'cat contact.txt' },
] as const

// =============================================================================
// SOCIAL LINKS
// =============================================================================

export const SOCIAL_LINKS = {
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',
  email: 'hello@mohsinbhat.dev',
} as const

// =============================================================================
// ANIMATION SETTINGS
// =============================================================================

export const ANIMATION = {
  // Durations (in seconds)
  fast: 0.2,
  normal: 0.3,
  slow: 0.6,

  // Easing
  easeInOut: [0.6, -0.05, 0.01, 0.99],
  easeOut: [0.4, 0, 0.2, 1],
  spring: { type: 'spring', stiffness: 300, damping: 30 },

  // Stagger
  staggerChildren: 0.1,
  delayChildren: 0.2,
} as const

// =============================================================================
// 3D SETTINGS
// =============================================================================

export const THREE_D_SETTINGS = {
  // Particle counts by device
  particles: {
    mobile: 500,
    tablet: 1000,
    desktop: 2000,
    large: 3000,
  },

  // Camera settings
  camera: {
    fov: 75,
    near: 0.1,
    far: 1000,
    position: [0, 0, 5] as [number, number, number],
  },

  // Performance
  targetFPS: 60,
  pixelRatio: [1, 2] as [number, number],
} as const

// =============================================================================
// BREAKPOINTS
// =============================================================================

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1440,
  xxxl: 1680,
  ultra: 1920,
} as const

// =============================================================================
// SITE CONFIG
// =============================================================================

export const SITE_CONFIG = {
  name: 'Mohsin Manzoor Bhat',
  title: 'Mohsin Manzoor Bhat - Portfolio',
  description: 'Web3 Developer & Blockchain Architect specializing in full-stack development, smart contracts, and decentralized applications.',
  url: 'https://mohsinbhat.dev',
  ogImage: '/og-image.png',
  keywords: [
    'Web3',
    'Blockchain',
    'Smart Contracts',
    'DeFi',
    'NFT',
    'Ethereum',
    'Solidity',
    'React',
    'Next.js',
    'Full Stack Developer',
  ],
} as const

// =============================================================================
// TERMINAL COMMANDS
// =============================================================================

export const TERMINAL_COMMANDS = {
  help: 'Display available commands',
  ls: 'List directory contents',
  cd: 'Change directory',
  cat: 'Display file contents',
  clear: 'Clear terminal screen',
  about: 'Display information about me',
  skills: 'Show my skills',
  projects: 'List all projects',
  contact: 'Show contact information',
  theme: 'Toggle light/dark theme',
} as const

// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type Category = keyof typeof CATEGORY_COLORS
export type Difficulty = keyof typeof DIFFICULTY_COLORS
export type Status = keyof typeof STATUS_COLORS
export type Breakpoint = keyof typeof BREAKPOINTS
export type TerminalCommand = keyof typeof TERMINAL_COMMANDS
