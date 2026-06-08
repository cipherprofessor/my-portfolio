# CyberFort Arena CTF - UI Design System & Implementation Guide

> A comprehensive design system for the **CyberFort Arena CTF Platform** combining cyber-themed aesthetics with performance-focused implementation patterns for an immersive CTF player experience.

**Version:** 1.0
**Last Updated:** January 1, 2026
**Status:** ✅ Ready for Implementation

---

## Table of Contents

1. [Design Philosophy & CTF Player Experience](#1-design-philosophy--ctf-player-experience)
2. [Mandatory: CyberFort Nexus UI Library](#2-mandatory-cyberfort-nexus-ui-library)
3. [CTF-Specific Color System](#3-ctf-specific-color-system)
4. [Typography for Cybersecurity](#4-typography-for-cybersecurity)
5. [Responsive Design (All Devices)](#5-responsive-design-all-devices)
6. [CTF Component Library](#6-ctf-component-library)
7. [Animation System (Framer Motion)](#7-animation-system-framer-motion)
8. [3D Effects & Visual Enhancements (Three.js)](#8-3d-effects--visual-enhancements-threejs)
9. [Smooth Scrolling (Lenis)](#9-smooth-scrolling-lenis)
10. [CTF-Specific Pages & Sections](#10-ctf-specific-pages--sections)
11. [Performance & Optimization](#11-performance--optimization)
12. [Implementation Checklist](#12-implementation-checklist)

---

## 1. Design Philosophy & CTF Player Experience

### Core Principles for CTF Platform

| Principle | CTF-Specific Implementation |
|-----------|----------------------------|
| **Hacker Aesthetic** | Terminal-inspired UI, monospace fonts, matrix-style effects, cyber colors |
| **Information Dense** | Dashboard must show challenge progress, leaderboard, team status at a glance |
| **Real-Time Updates** | WebSocket-driven live leaderboard, instant flag validation feedback |
| **Competitive Edge** | Visual feedback for achievements, rank changes, first blood, streaks |
| **Challenge-Focused** | Challenge cards are hero elements with clear difficulty, category, points |
| **Dark Mode First** | CTF players prefer dark themes - primary mode with optional light |
| **Performance Critical** | Sub-second page loads, smooth 60fps animations even during competitions |
| **Mobile Responsive** | Full functionality on tablets/phones for players on the go |

### CTF Player Personas

#### 1. **Competitive Hacker** (40%)
- **Needs**: Real-time leaderboard, challenge filters by category, difficulty indicators
- **Pain Points**: Slow challenge spawns, unclear point values, missing category filters
- **UI Focus**: Speed, clarity, competitive elements (ranks, badges, first blood)

#### 2. **Learning Student** (35%)
- **Needs**: Structured learning paths, hint system, write-up access, progress tracking
- **Pain Points**: Overwhelming challenge lists, unclear difficulty progression
- **UI Focus**: Guidance, tooltips, progress visualization, learning paths

#### 3. **Team Collaborator** (15%)
- **Needs**: Team chat, shared progress, role indicators, contribution tracking
- **Pain Points**: Poor communication tools, unclear team member roles
- **UI Focus**: Collaboration tools, team dashboards, communication

#### 4. **Event Organizer** (10%)
- **Needs**: Admin controls, real-time monitoring, challenge management, analytics
- **Pain Points**: Complex admin interfaces, poor analytics visualization
- **UI Focus**: Power tools, analytics dashboards, bulk operations

---

## 2. Mandatory: CyberFort Nexus UI Library

> **CRITICAL**: All UI components MUST use `@cyber-fort-tech/nexus-ui` as the foundation. This ensures consistency across the CyberFort ecosystem.

### Installation

```bash
# Core library
npm install @cyber-fort-tech/nexus-ui

# Required peer dependencies
npm install react react-dom
npm install three @react-three/fiber @react-three/drei
npm install recharts framer-motion
npm install @studio-freight/lenis lenis
npm install lucide-react @heroicons/react
```

### Import Pattern for CTF Arena

```tsx
// App.tsx or main layout file
import '@cyber-fort-tech/nexus-ui/styles'; // REQUIRED - Import styles globally

// Component imports
import {
  // Atoms
  Button, Input, Badge, Avatar, Checkbox, Switch, Select,
  Spinner, Progress, Skeleton, Chip, SearchInput,
  PasswordInput, CopyButton, Rating, Kbd,

  // Molecules
  Alert, Toast, Tooltip, Breadcrumbs, Pagination,
  Stepper, Popover,

  // Organisms
  Card, CardHeader, CardBody, CardFooter,
  Modal, Tabs, TabsList, TabsTrigger, TabsContent,
  Dropdown, Table, Accordion, AccordionItem,
  Drawer, EmptyState, StatCard, ConfirmationModal,
  Timeline, TimelineItem, CodeBlock, PageHeader,
  Sidebar, SidebarNavGroup, SidebarNavItem,
  FileUpload, DatePicker, MultiSelect,

  // Charts
  AreaChart, BarChart, PieChart, DonutChart, LineChart,

  // Templates
  NotFoundPage, AccessDeniedPage, ServerErrorPage,
  LoadingScreen,

  // 3D/Visual
  ParticleBackground, SecurityShield
} from '@cyber-fort-tech/nexus-ui';
```

### Nexus UI + Custom CTF Components Pattern

```tsx
// ✅ CORRECT: Extend nexus-ui via composition
import { Card } from '@cyber-fort-tech/nexus-ui';

export const ChallengeCard = ({ challenge }) => (
  <Card className="ctf-challenge-card">
    {/* Custom CTF-specific content using nexus-ui base */}
  </Card>
);

// ❌ WRONG: Don't fork or duplicate nexus-ui components
// Don't create custom Card from scratch if nexus-ui provides it
```

### Integration with Nexus SDK (Authentication)

```tsx
// App.tsx
import { NexusProvider, ProtectedRoute, useNexusAuth } from '@cyber-fort-tech/nexus';

const nexusConfig = {
  umsApiUrl: import.meta.env.VITE_UMS_API_URL || 'http://localhost:1201',
  umsWebUrl: import.meta.env.VITE_UMS_WEB_URL || 'http://localhost:9016',
  serviceName: 'arena', // CTF service name
  loginPath: '/login',
  signupPath: '/register',
};

<NexusProvider config={nexusConfig} autoCheckSSO={true}>
  <Routes>
    {/* Public routes */}
    <Route path="/" element={<HomePage />} />
    <Route path="/login" element={<AuthPage />} />

    {/* Protected routes */}
    <ProtectedRoute>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/challenges" element={<ChallengeListPage />} />
    </ProtectedRoute>

    {/* Admin routes with role check */}
    <ProtectedRoute roles={['admin', 'system_admin']}>
      <Route path="/admin" element={<AdminDashboard />} />
    </ProtectedRoute>
  </Routes>
</NexusProvider>

// Using auth hooks
const ChallengeDetailPage = () => {
  const { user, isAuthenticated, logout } = useNexusAuth();
  // ...
};
```

---

## 3. CTF-Specific Color System

### Primary Color Palette (Cyber Theme)

```css
:root {
  /* Brand Colors - Hacker Green + Cyber Accents */
  --ctf-primary: #00ff41;        /* Matrix green - primary CTF color */
  --ctf-primary-glow: rgba(0, 255, 65, 0.4);
  --ctf-secondary: #01E6DD;      /* Cyan - CyberFort brand */
  --ctf-tertiary: #FE8FEB;       /* Pink - accent highlights */

  /* Background Colors (Dark First) */
  --bg-primary: #0a0a0a;         /* Main background - near black */
  --bg-secondary: #0d0d12;       /* Input backgrounds */
  --bg-surface: #12121a;         /* Cards, containers */
  --bg-elevated: #1a1a24;        /* Modals, dropdowns */
  --bg-terminal: #0c0c0c;        /* Code blocks, terminal */

  /* CTF Challenge Category Colors */
  --category-web: #3b82f6;       /* Blue - Web Exploitation */
  --category-pwn: #ef4444;       /* Red - Binary Exploitation */
  --category-rev: #a855f7;       /* Purple - Reverse Engineering */
  --category-crypto: #f59e0b;    /* Amber - Cryptography */
  --category-forensics: #10b981; /* Emerald - Forensics */
  --category-osint: #06b6d4;     /* Cyan - OSINT */
  --category-misc: #8b5cf6;      /* Violet - Miscellaneous */

  /* Difficulty Level Colors */
  --difficulty-beginner: #22c55e;   /* Green */
  --difficulty-intermediate: #f59e0b; /* Orange */
  --difficulty-advanced: #f97316;    /* Dark Orange */
  --difficulty-expert: #dc2626;      /* Red */

  /* Status Colors */
  --status-solved: #22c55e;      /* Green - Challenge solved */
  --status-attempted: #f59e0b;   /* Orange - Attempts made */
  --status-locked: #6b7280;      /* Gray - Not unlocked */
  --status-live: #ef4444;        /* Red - Live event */
  --status-upcoming: #3b82f6;    /* Blue - Upcoming */
  --status-ended: #6b7280;       /* Gray - Event ended */

  /* Text Colors (Dark Mode) */
  --text-primary: #ffffff;
  --text-secondary: #c5c9d3;
  --text-tertiary: #9ca3af;
  --text-muted: #6b7280;
  --text-success: #22c55e;
  --text-error: #ef4444;
  --text-warning: #f59e0b;

  /* Border Colors */
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-default: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(255, 255, 255, 0.12);
  --border-focus: rgba(0, 255, 65, 0.5); /* Matrix green focus */

  /* Glow Effects for CTF */
  --glow-green: 0 0 20px rgba(0, 255, 65, 0.3);
  --glow-green-intense: 0 0 40px rgba(0, 255, 65, 0.6);
  --glow-cyan: 0 0 20px rgba(1, 230, 221, 0.3);
  --glow-red: 0 0 20px rgba(239, 68, 68, 0.4);
}
```

### CTF Gradient Patterns

```css
/* Matrix-style green gradient */
.gradient-matrix {
  background: linear-gradient(135deg, #00ff41 0%, #00cc33 100%);
}

/* Cyber accent gradient (brand) */
.gradient-cyber {
  background: linear-gradient(135deg, #01E6DD 0%, #FE8FEB 100%);
}

/* Dark to light gradient for cards */
.gradient-card {
  background: linear-gradient(135deg, #12121a 0%, #1a1a24 100%);
}

/* Animated gradient text (for titles) */
.gradient-text-cyber {
  background: linear-gradient(90deg, #00ff41, #01E6DD, #FE8FEB);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 3s ease infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
```

### Challenge Category Badge System

```tsx
// CategoryBadge.tsx
import { Badge } from '@cyber-fort-tech/nexus-ui';

const categoryColors = {
  web: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  pwn: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
  rev: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  crypto: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  forensics: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  osint: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  misc: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20' },
};

export const CategoryBadge = ({ category }) => {
  const colors = categoryColors[category.toLowerCase()] || categoryColors.misc;
  return (
    <Badge
      className={`${colors.bg} ${colors.text} ${colors.border} border`}
      variant="outline"
    >
      {category.toUpperCase()}
    </Badge>
  );
};
```

---

## 4. Typography for Cybersecurity

### Font Stack

```css
:root {
  /* Primary: Clean, modern sans-serif */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

  /* Display: Cyber-themed headings */
  --font-display: 'Orbitron', 'Tomorrow', 'Chakra Petch', sans-serif;

  /* Monospace: Terminal, code, flags */
  --font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;

  /* Body: Readable content */
  --font-body: 'Inter', sans-serif;
}
```

### Font Loading (index.html)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Type Scale for CTF

```scss
// Hero titles (homepage, event banners)
.text-hero-ctf {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

// Page titles
.text-h1-ctf {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  line-height: 1.2;
  text-transform: uppercase;
}

// Section headers
.text-h2-ctf {
  font-family: var(--font-primary);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 600;
  line-height: 1.3;
}

// Challenge titles
.text-challenge-title {
  font-family: var(--font-primary);
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  font-weight: 600;
  line-height: 1.3;
}

// Body text
.text-body-ctf {
  font-family: var(--font-body);
  font-size: clamp(0.875rem, 1vw, 1rem);
  font-weight: 400;
  line-height: 1.6;
}

// Terminal/Code text
.text-terminal {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  letter-spacing: 0.02em;
}

// Flag display
.text-flag {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 500;
  color: var(--ctf-primary);
  background: rgba(0, 255, 65, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid rgba(0, 255, 65, 0.3);
}
```

---

## 5. Responsive Design (All Devices)

### Comprehensive Breakpoint System

```scss
// Tailwind-compatible breakpoints
$breakpoints: (
  'xs': 480px,      // iPhone SE, small phones (portrait)
  'sm': 640px,      // Large phones (landscape), small tablets (portrait)
  'md': 768px,      // iPads (portrait), tablets
  'lg': 1024px,     // iPad Pro (portrait), small laptops
  'xl': 1280px,     // 14" laptops (1366x768, 1440x900) - MacBook Air/Pro 13"
  'xxl': 1440px,    // 15" laptops (1680x1050, 1920x1080) - MacBook Pro 14"/15"
  'xxxl': 1680px,   // 16" laptops - MacBook Pro 16", Windows laptops
  'ultra': 1920px,  // Full HD+ displays, iMacs, external monitors
);
```

### Device-Specific Mixins

```scss
// Mobile phones (portrait)
@mixin mobile {
  @media (max-width: 639px) { @content; }
}

// Tablets (portrait + landscape)
@mixin tablet {
  @media (min-width: 640px) and (max-width: 1023px) { @content; }
}

// 13-14" Laptops (MacBook Air, MacBook Pro 13")
@mixin laptop-13-14 {
  @media (min-width: 1024px) and (max-width: 1439px) { @content; }
}

// 14-15" Laptops (MacBook Pro 14", 15")
@mixin laptop-14-15 {
  @media (min-width: 1440px) and (max-width: 1679px) { @content; }
}

// 16"+ Laptops (MacBook Pro 16", Large Windows laptops)
@mixin laptop-16-plus {
  @media (min-width: 1680px) and (max-width: 1919px) { @content; }
}

// Desktop/iMac (1920px+)
@mixin desktop {
  @media (min-width: 1920px) { @content; }
}

// Touch devices
@mixin touch {
  @media (hover: none) and (pointer: coarse) { @content; }
}

// High DPI (Retina displays)
@mixin retina {
  @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) { @content; }
}
```

### Responsive Layout Patterns

#### CTF Dashboard Sidebar

```scss
.ctf-sidebar {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  transition: all 0.3s ease;
  z-index: 40;

  // Mobile: Hidden by default, slide-in drawer
  @include mobile {
    width: 280px;
    transform: translateX(-100%);

    &.open {
      transform: translateX(0);
      box-shadow: 4px 0 24px rgba(0, 0, 0, 0.5);
    }
  }

  // Tablet: Collapsed icon-only (64px)
  @include tablet {
    width: 64px;

    .sidebar-text {
      display: none;
    }

    .sidebar-icon {
      margin: 0 auto;
    }
  }

  // 13-14" Laptop: Standard width (240px)
  @include laptop-13-14 {
    width: 240px;
  }

  // 14-15" Laptop: Comfortable width (260px)
  @include laptop-14-15 {
    width: 260px;
  }

  // 16"+ Laptop & Desktop: Expanded width (280px)
  @include laptop-16-plus {
    width: 280px;
  }

  @include desktop {
    width: 300px;
  }
}

.ctf-main-content {
  transition: margin-left 0.3s ease;

  @include mobile {
    margin-left: 0;
    width: 100%;
  }

  @include tablet {
    margin-left: 64px;
  }

  @include laptop-13-14 {
    margin-left: 240px;
  }

  @include laptop-14-15 {
    margin-left: 260px;
  }

  @include laptop-16-plus {
    margin-left: 280px;
  }

  @include desktop {
    margin-left: 300px;
  }
}
```

#### Challenge Grid Layout

```scss
.challenge-grid {
  display: grid;
  gap: var(--space-4);

  // Mobile: Single column
  @include mobile {
    grid-template-columns: 1fr;
  }

  // Tablet: 2 columns
  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  // 13-14" Laptop: 2-3 columns based on width
  @include laptop-13-14 {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }

  // 14-15" Laptop: 3 columns
  @include laptop-14-15 {
    grid-template-columns: repeat(3, 1fr);
  }

  // 16"+ Laptop: 3-4 columns
  @include laptop-16-plus {
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  }

  // Desktop: 4 columns
  @include desktop {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

#### Stats Dashboard Grid

```scss
.stats-grid {
  display: grid;
  gap: var(--space-4);

  @include mobile {
    grid-template-columns: 1fr;
  }

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include laptop-13-14 {
    grid-template-columns: repeat(3, 1fr);
  }

  @include laptop-14-15, laptop-16-plus, desktop {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Container Widths

```scss
.container-ctf {
  width: 100%;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 4rem);

  // Max widths by screen size
  @include mobile {
    max-width: 100%;
  }

  @include tablet {
    max-width: 768px;
  }

  @include laptop-13-14 {
    max-width: 1200px;
  }

  @include laptop-14-15 {
    max-width: 1400px;
  }

  @include laptop-16-plus, desktop {
    max-width: 1600px;
  }
}

// Narrow container for content pages
.container-narrow {
  max-width: 960px;
}

// Full-width for dashboard with sidebar
.container-dashboard {
  max-width: calc(100vw - var(--sidebar-width));
}
```

---

## 6. CTF Component Library

### Challenge Card (Primary Component)

```tsx
// components/ctf/ChallengeCard.tsx
import { motion } from 'framer-motion';
import { Card, Badge, Button, Progress, Tooltip } from '@cyber-fort-tech/nexus-ui';
import { Lock, Users, Star, Trophy, Flame } from 'lucide-react';
import { CategoryBadge } from './CategoryBadge';
import { DifficultyBadge } from './DifficultyBadge';

interface ChallengeCardProps {
  challenge: {
    id: string;
    title: string;
    category: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    points: number;
    solves: number;
    isSolved: boolean;
    isFirstBlood: boolean;
    isLocked: boolean;
    description: string;
    tags: string[];
  };
  onSelect: (id: string) => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, onSelect }) => {
  const difficultyColors = {
    beginner: 'from-green-500/20 to-emerald-500/10',
    intermediate: 'from-orange-500/20 to-amber-500/10',
    advanced: 'from-red-500/20 to-orange-500/10',
    expert: 'from-red-600/30 to-red-500/10',
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className={`
          group relative overflow-hidden cursor-pointer
          bg-[#12121a]/80 backdrop-blur-sm
          border border-white/[0.06]
          hover:border-white/[0.12]
          transition-all duration-300
          ${challenge.isSolved ? 'ring-2 ring-green-500/30' : ''}
          ${challenge.isLocked ? 'opacity-60 cursor-not-allowed' : ''}
        `}
        onClick={() => !challenge.isLocked && onSelect(challenge.id)}
      >
        {/* Gradient overlay based on difficulty */}
        <div className={`absolute inset-0 bg-gradient-to-br ${difficultyColors[challenge.difficulty]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

        {/* First Blood indicator */}
        {challenge.isFirstBlood && (
          <div className="absolute top-3 right-3 z-10">
            <Tooltip content="First Blood!">
              <Flame className="w-6 h-6 text-red-500 animate-pulse" />
            </Tooltip>
          </div>
        )}

        {/* Locked overlay */}
        {challenge.isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
            <Lock className="w-8 h-8 text-gray-400" />
          </div>
        )}

        <CardHeader className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-white truncate mb-2 font-[var(--font-primary)]">
                {challenge.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-3">
                <CategoryBadge category={challenge.category} />
                <DifficultyBadge difficulty={challenge.difficulty} />
              </div>
            </div>

            {/* Points indicator */}
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 text-lg font-bold text-[var(--ctf-primary)] font-mono">
                <Trophy className="w-4 h-4" />
                {challenge.points}
              </div>
              {challenge.isSolved && (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-1">
                  SOLVED
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>

        <CardBody className="relative z-10">
          <p className="text-sm text-gray-400 line-clamp-2 mb-3">
            {challenge.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {challenge.tags.map((tag, i) => (
              <Badge
                key={i}
                variant="outline"
                className="text-xs bg-white/[0.04] border-white/[0.08]"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Solve count */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>{challenge.solves} solves</span>
            </div>
            {challenge.isSolved && (
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            )}
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
};
```

### Leaderboard Component

```tsx
// components/ctf/Leaderboard.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { Card, Avatar, Badge, Progress } from '@cyber-fort-tech/nexus-ui';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  previousRank: number;
  username: string;
  avatar: string;
  points: number;
  solves: number;
  team?: string;
  isCurrentUser: boolean;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  maxPoints: number;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries, maxPoints }) => {
  const getRankIcon = (rank: number) => {
    const icons = {
      1: { icon: Trophy, color: 'text-yellow-500', glow: 'shadow-yellow-500/50' },
      2: { icon: Trophy, color: 'text-gray-400', glow: 'shadow-gray-400/50' },
      3: { icon: Trophy, color: 'text-orange-600', glow: 'shadow-orange-600/50' },
    };
    return icons[rank] || null;
  };

  const getRankChange = (current: number, previous: number) => {
    if (current < previous) return { icon: TrendingUp, color: 'text-green-500', label: `+${previous - current}` };
    if (current > previous) return { icon: TrendingDown, color: 'text-red-500', label: `-${current - previous}` };
    return { icon: Minus, color: 'text-gray-500', label: '-' };
  };

  return (
    <Card className="bg-[#12121a]/80 backdrop-blur-sm border border-white/[0.06]">
      <CardHeader>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-[var(--ctf-primary)]" />
          Live Leaderboard
        </h2>
      </CardHeader>
      <CardBody className="p-0">
        <div className="divide-y divide-white/[0.06]">
          <AnimatePresence mode="popLayout">
            {entries.map((entry, index) => {
              const rankIcon = getRankIcon(entry.rank);
              const rankChange = getRankChange(entry.rank, entry.previousRank);
              const progressPercent = (entry.points / maxPoints) * 100;

              return (
                <motion.div
                  key={entry.username}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`
                    p-4 flex items-center gap-4 relative
                    ${entry.isCurrentUser ? 'bg-[var(--ctf-primary)]/10 border-l-4 border-[var(--ctf-primary)]' : ''}
                    hover:bg-white/[0.02] transition-colors duration-200
                  `}
                >
                  {/* Rank */}
                  <div className="w-12 text-center">
                    {rankIcon ? (
                      <div className={`inline-flex items-center justify-center ${rankIcon.color}`}>
                        <rankIcon.icon className={`w-6 h-6 ${rankIcon.glow} shadow-lg`} />
                      </div>
                    ) : (
                      <span className="text-xl font-bold text-gray-400 font-mono">
                        #{entry.rank}
                      </span>
                    )}
                  </div>

                  {/* Avatar */}
                  <Avatar
                    src={entry.avatar}
                    alt={entry.username}
                    className="ring-2 ring-white/[0.08]"
                  />

                  {/* User info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-semibold truncate ${entry.isCurrentUser ? 'text-[var(--ctf-primary)]' : 'text-white'}`}>
                        {entry.username}
                      </h3>
                      {entry.team && (
                        <Badge variant="outline" className="text-xs">
                          {entry.team}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                      <span className="font-mono">{entry.points} pts</span>
                      <span>•</span>
                      <span>{entry.solves} solves</span>
                    </div>

                    {/* Progress bar */}
                    <Progress
                      value={progressPercent}
                      className="mt-2 h-1.5"
                      indicatorClassName="bg-[var(--ctf-primary)]"
                    />
                  </div>

                  {/* Rank change indicator */}
                  <div className={`flex items-center gap-1 text-sm font-medium ${rankChange.color}`}>
                    <rankChange.icon className="w-4 h-4" />
                    <span className="font-mono">{rankChange.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </CardBody>
    </Card>
  );
};
```

### Terminal Output Component

```tsx
// components/ctf/TerminalOutput.tsx
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Card, Button, CopyButton } from '@cyber-fort-tech/nexus-ui';
import { Terminal, ChevronRight } from 'lucide-react';

interface TerminalOutputProps {
  title?: string;
  output: string[];
  prompt?: string;
  isLive?: boolean;
  maxHeight?: string;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({
  title = 'Terminal',
  output,
  prompt = 'user@ctf:~$',
  isLive = false,
  maxHeight = '400px'
}) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [displayedLines]);

  // Simulate typing effect for live terminals
  useEffect(() => {
    if (isLive && output.length > displayedLines.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(output.slice(0, displayedLines.length + 1));
      }, 100);
      return () => clearTimeout(timer);
    } else if (!isLive) {
      setDisplayedLines(output);
    }
  }, [output, displayedLines.length, isLive]);

  return (
    <Card className="bg-[var(--bg-terminal)] border border-[var(--ctf-primary)]/30 overflow-hidden">
      {/* Terminal header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[var(--ctf-primary)]/10 border-b border-[var(--ctf-primary)]/20">
        <div className="flex items-center gap-2 text-[var(--ctf-primary)]">
          <Terminal className="w-4 h-4" />
          <span className="text-sm font-mono font-medium">{title}</span>
        </div>
        <CopyButton text={output.join('\n')} />
      </div>

      {/* Terminal content */}
      <div
        ref={terminalRef}
        className="p-4 font-mono text-sm overflow-y-auto scrollbar-thin scrollbar-thumb-[var(--ctf-primary)]/30 scrollbar-track-transparent"
        style={{ maxHeight }}
      >
        {displayedLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-2 mb-1"
          >
            <ChevronRight className="w-4 h-4 text-[var(--ctf-primary)] flex-shrink-0 mt-0.5" />
            <span className="text-gray-300 whitespace-pre-wrap">{line}</span>
          </motion.div>
        ))}

        {/* Blinking cursor for live terminals */}
        {isLive && (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[var(--ctf-primary)]">{prompt}</span>
            <motion.span
              className="w-2 h-4 bg-[var(--ctf-primary)]"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
        )}
      </div>
    </Card>
  );
};
```

### Event Countdown Timer

```tsx
// components/ctf/EventCountdown.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@cyber-fort-tech/nexus-ui';
import { Clock, Calendar } from 'lucide-react';

interface EventCountdownProps {
  eventName: string;
  targetDate: Date;
  status: 'upcoming' | 'live' | 'ended';
}

export const EventCountdown: React.FC<EventCountdownProps> = ({
  eventName,
  targetDate,
  status
}) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();
    return () => clearInterval(timer);
  }, [targetDate]);

  const statusConfig = {
    upcoming: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', label: 'Starting in' },
    live: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', label: 'LIVE NOW' },
    ended: { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/30', label: 'Event Ended' }
  };

  const config = statusConfig[status];

  return (
    <Card className={`${config.bg} border ${config.border} backdrop-blur-sm`}>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          {status === 'live' ? (
            <motion.div
              className="w-3 h-3 bg-red-500 rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          ) : (
            <Calendar className={`w-5 h-5 ${config.text}`} />
          )}
          <h3 className={`text-lg font-semibold ${config.text}`}>{eventName}</h3>
        </div>

        {status === 'ended' ? (
          <p className="text-gray-400 text-center py-4">This event has concluded</p>
        ) : status === 'live' ? (
          <div className="text-center">
            <motion.div
              className="text-3xl font-bold text-red-400 font-mono mb-2"
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              EVENT LIVE
            </motion.div>
            <p className="text-sm text-gray-400">Good luck, hackers!</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="text-center">
                <motion.div
                  className="text-3xl font-bold text-white font-mono mb-1"
                  key={value}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {String(value).padStart(2, '0')}
                </motion.div>
                <div className="text-xs text-gray-500 uppercase">{unit}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};
```

---

## 7. Animation System (Framer Motion)

### Core Animation Configuration

```typescript
// config/animations.ts
export const animationConfig = {
  // Timing
  timing: {
    instant: 0.1,
    fast: 0.2,
    normal: 0.3,
    slow: 0.5,
  },

  // Easing curves
  easing: {
    standard: [0.4, 0, 0.2, 1],
    emphasized: [0.4, 0, 0, 1],
    decelerate: [0, 0, 0.2, 1],
    accelerate: [0.4, 0, 1, 1],
  },

  // Spring presets
  spring: {
    gentle: { type: 'spring', stiffness: 100, damping: 15 },
    snappy: { type: 'spring', stiffness: 300, damping: 30 },
    bouncy: { type: 'spring', stiffness: 500, damping: 15 },
  }
};
```

### CTF-Specific Animation Variants

```typescript
// components/animations/variants.ts
import { Variants } from 'framer-motion';

// Page transitions
export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 }
  }
};

// Challenge card stagger
export const challengeGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

export const challengeCardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  }
};

// Leaderboard entry animations
export const leaderboardEntryVariants: Variants = {
  initial: { opacity: 0, x: -50 },
  animate: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: index * 0.05,
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1]
    }
  }),
  exit: { opacity: 0, x: 50, transition: { duration: 0.2 } }
};

// Rank change pulse
export const rankPulseVariants: Variants = {
  initial: { scale: 1 },
  pulse: {
    scale: [1, 1.2, 1],
    boxShadow: [
      '0 0 0 rgba(0, 255, 65, 0)',
      '0 0 20px rgba(0, 255, 65, 0.5)',
      '0 0 0 rgba(0, 255, 65, 0)'
    ],
    transition: { duration: 0.6, ease: 'easeInOut' }
  }
};

// Flag submission success
export const flagSuccessVariants: Variants = {
  initial: { scale: 0, rotate: -180, opacity: 0 },
  animate: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20
    }
  }
};

// Modal overlay
export const modalOverlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

// Modal content
export const modalContentVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2 }
  }
};

// Notification slide in
export const notificationVariants: Variants = {
  initial: { opacity: 0, x: 300 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  exit: {
    opacity: 0,
    x: 300,
    transition: { duration: 0.2 }
  }
};

// Matrix rain effect
export const matrixRainVariants: Variants = {
  animate: {
    y: ['0%', '100%'],
    opacity: [0, 1, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};
```

### Scroll-Triggered Animations

```tsx
// components/animations/ScrollReveal.tsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  className = ''
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const directionOffsets = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 }
  };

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
  );
};
```

### Hover Effects

```scss
// Lift on hover (challenge cards, buttons)
.hover-lift {
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
}

// Glow on hover (important CTAs)
.hover-glow-green {
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 0 30px rgba(0, 255, 65, 0.4);
  }
}

// Scale on hover (icons, avatars)
.hover-scale {
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
}
```

---

## 8. 3D Effects & Visual Enhancements (Three.js)

### Three.js Setup

```tsx
// components/3d/ThreeCanvas.tsx
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { LoadingScreen } from '@cyber-fort-tech/nexus-ui';

interface ThreeCanvasProps {
  children: React.ReactNode;
  className?: string;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ children, className = '' }) => (
  <div className={`w-full h-full ${className}`}>
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]} // Pixel ratio for retina displays
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      }}
    >
      <Suspense fallback={null}>
        {children}
      </Suspense>
    </Canvas>
  </div>
);
```

### Animated Background Particles

```tsx
// components/3d/CTFParticleField.tsx
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CTFParticleFieldProps {
  count?: number;
  spread?: number;
  color?: 'green' | 'cyan' | 'mixed';
}

export const CTFParticleField: React.FC<CTFParticleFieldProps> = ({
  count = 1000,
  spread = 10,
  color = 'green'
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorMap = {
      green: { r: 0, g: 1, b: 0.25 }, // Matrix green
      cyan: { r: 0.004, g: 0.902, b: 0.867 }, // Cyan
      mixed: null // Will randomize
    };

    for (let i = 0; i < count; i++) {
      // Positions
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;

      // Colors
      if (color === 'mixed') {
        // Mix between green and cyan
        const t = Math.random();
        colors[i * 3] = THREE.MathUtils.lerp(0, 0.004, t);
        colors[i * 3 + 1] = THREE.MathUtils.lerp(1, 0.902, t);
        colors[i * 3 + 2] = THREE.MathUtils.lerp(0.25, 0.867, t);
      } else {
        const c = colorMap[color];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
    }

    return { positions, colors };
  }, [count, spread, color]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};
```

### CTF Trophy 3D Model

```tsx
// components/3d/Trophy3D.tsx
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';

export const Trophy3D: React.FC<{ animate?: boolean }> = ({ animate = true }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && animate) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base */}
      <Cylinder args={[0.5, 0.5, 0.2]} position={[0, -0.8, 0]}>
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
      </Cylinder>

      {/* Stem */}
      <Cylinder args={[0.1, 0.15, 0.5]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
      </Cylinder>

      {/* Cup */}
      <Sphere args={[0.4, 32, 32]} scale={[1, 1.2, 1]}>
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
      </Sphere>

      {/* Handles */}
      <group position={[0.5, 0, 0]}>
        <Cylinder args={[0.05, 0.05, 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </Cylinder>
      </group>
      <group position={[-0.5, 0, 0]}>
        <Cylinder args={[0.05, 0.05, 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </Cylinder>
      </group>

      {/* Lighting */}
      <pointLight position={[2, 2, 2]} intensity={1} color="#FFD700" />
      <pointLight position={[-2, -2, 2]} intensity={0.5} color="#00ff41" />
    </group>
  );
};
```

### Usage in Pages

```tsx
// pages/HomePage.tsx
import { ThreeCanvas } from '@/components/3d/ThreeCanvas';
import { CTFParticleField } from '@/components/3d/CTFParticleField';
import { ParticleBackground } from '@cyber-fort-tech/nexus-ui';

export const HomePage = () => {
  return (
    <div className="relative min-h-screen">
      {/* Option 1: Use nexus-ui ParticleBackground */}
      <ParticleBackground className="absolute inset-0 pointer-events-none" />

      {/* Option 2: Custom Three.js background */}
      <div className="absolute inset-0 pointer-events-none">
        <ThreeCanvas>
          <CTFParticleField count={1500} spread={15} color="mixed" />
          <ambientLight intensity={0.5} />
        </ThreeCanvas>
      </div>

      {/* Page content */}
      <div className="relative z-10">
        {/* Your content here */}
      </div>
    </div>
  );
};
```

---

## 9. Smooth Scrolling (Lenis)

### Installation & Setup

```bash
npm install @studio-freight/lenis lenis
```

### Global Lenis Provider

```tsx
// components/SmoothScroll.tsx
import { ReactLenis } from '@studio-freight/react-lenis';
import { ReactNode } from 'react';

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({ children }) => {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,        // Smoothness (0-1, lower = smoother)
        duration: 1.2,    // Scroll duration
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      }}
    >
      {children}
    </ReactLenis>
  );
};
```

### App Integration

```tsx
// main.tsx or App.tsx
import { SmoothScrollProvider } from './components/SmoothScroll';
import 'lenis/dist/lenis.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </BrowserRouter>
  </React.StrictMode>
);
```

### Scroll-to Functionality

```tsx
// hooks/useScrollTo.ts
import { useLenis } from '@studio-freight/react-lenis';

export const useScrollTo = () => {
  const lenis = useLenis();

  const scrollTo = (target: string | number | HTMLElement, options?: {
    offset?: number;
    duration?: number;
    immediate?: boolean;
  }) => {
    lenis?.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.2,
      immediate: options?.immediate ?? false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  };

  return scrollTo;
};

// Usage in components
import { useScrollTo } from '@/hooks/useScrollTo';

const ChallengeNav = () => {
  const scrollTo = useScrollTo();

  return (
    <button onClick={() => scrollTo('#challenges', { offset: -80 })}>
      View Challenges
    </button>
  );
};
```

### Parallax Effects

```tsx
// components/effects/Parallax.tsx
import { useRef } from 'react';
import { useLenis } from '@studio-freight/react-lenis';
import { motion, useTransform, useMotionValue } from 'framer-motion';

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number; // Negative for slower, positive for faster
  className?: string;
}

export const Parallax: React.FC<ParallaxProps> = ({
  children,
  speed = 0.5,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const scrollY = useMotionValue(0);

  useLenis(({ scroll }) => {
    scrollY.set(scroll);
  });

  const y = useTransform(
    scrollY,
    (value) => {
      if (!ref.current) return 0;
      const rect = ref.current.getBoundingClientRect();
      const offsetTop = rect.top + value;
      return (value - offsetTop) * speed;
    }
  );

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};
```

### Disable Scroll for Modals

```tsx
// hooks/useLenisControl.ts
import { useLenis } from '@studio-freight/react-lenis';
import { useEffect } from 'react';

export const useLenisControl = (isLocked: boolean) => {
  const lenis = useLenis();

  useEffect(() => {
    if (isLocked) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [isLocked, lenis]);
};

// Usage in Modal component
import { useLenisControl } from '@/hooks/useLenisControl';

const ChallengeModal = ({ isOpen, onClose, challenge }) => {
  useLenisControl(isOpen); // Stops scrolling when modal is open

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Modal content */}
    </Modal>
  );
};
```

---

## 10. CTF-Specific Pages & Sections

### Homepage Hero Section

```tsx
// pages/HomePage/HeroSection.tsx
import { motion } from 'framer-motion';
import { Button } from '@cyber-fort-tech/nexus-ui';
import { ParticleBackground } from '@cyber-fort-tech/nexus-ui';
import { Terminal, Trophy, Users, Zap } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
      {/* Animated background */}
      <ParticleBackground className="absolute inset-0" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      {/* Gradient orbs */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-[var(--ctf-primary)]/30 to-cyan-500/10 rounded-full blur-[120px]"
      />

      {/* Content */}
      <div className="relative z-10 container-ctf text-center px-6">
        <ScrollReveal direction="up">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-hero-ctf mb-6 bg-gradient-to-r from-[var(--ctf-primary)] via-[var(--ctf-secondary)] to-[var(--ctf-tertiary)] bg-clip-text text-transparent">
              CyberFort Arena
            </h1>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master cybersecurity through hands-on CTF challenges.
            Compete, learn, and climb the leaderboard.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-[var(--ctf-primary)] hover:bg-[var(--ctf-primary)]/90 text-black font-bold shadow-lg shadow-[var(--ctf-primary)]/30"
            >
              <Terminal className="w-5 h-5 mr-2" />
              Start Hacking
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08]"
            >
              View Challenges
            </Button>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal direction="up" delay={0.6}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Users, number: '10K+', label: 'Players' },
              { icon: Terminal, number: '500+', label: 'Challenges' },
              { icon: Trophy, number: '100+', label: 'Events' },
              { icon: Zap, number: '<10s', label: 'Deploy Time' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] rounded-xl p-4"
                whileHover={{ scale: 1.05, borderColor: 'rgba(0, 255, 65, 0.3)' }}
              >
                <stat.icon className="w-8 h-8 text-[var(--ctf-primary)] mx-auto mb-2" />
                <div className="text-3xl font-bold text-white font-mono mb-1">{stat.number}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
```

### Dashboard Layout

```tsx
// pages/DashboardPage.tsx
import { useState } from 'react';
import { Sidebar, SidebarNavGroup, SidebarNavItem } from '@cyber-fort-tech/nexus-ui';
import {
  Home, Target, Users, Trophy, BarChart, Settings,
  Flag, Terminal, BookOpen, Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    {
      group: 'Main',
      items: [
        { icon: Home, label: 'Dashboard', path: '/dashboard' },
        { icon: Target, label: 'Challenges', path: '/challenges', badge: 'NEW' },
        { icon: Calendar, label: 'Events', path: '/events' },
      ]
    },
    {
      group: 'Competition',
      items: [
        { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
        { icon: Users, label: 'Teams', path: '/teams' },
        { icon: Flag, label: 'My Solves', path: '/solves' },
      ]
    },
    {
      group: 'Learning',
      items: [
        { icon: BookOpen, label: 'Learning Paths', path: '/learn' },
        { icon: Terminal, label: 'Writeups', path: '/writeups' },
      ]
    },
    {
      group: 'Account',
      items: [
        { icon: BarChart, label: 'Statistics', path: '/stats' },
        { icon: Settings, label: 'Settings', path: '/settings' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Sidebar */}
      <div className="ctf-sidebar">
        <Sidebar>
          {/* Logo */}
          <div className="p-4 border-b border-white/[0.06]">
            <h1 className="text-xl font-bold text-[var(--ctf-primary)] font-[var(--font-display)]">
              CYBERFORT
            </h1>
          </div>

          {/* Navigation */}
          <div className="p-4 space-y-6">
            {navigation.map((group, i) => (
              <SidebarNavGroup key={i} title={group.group}>
                {group.items.map((item, j) => (
                  <SidebarNavItem
                    key={j}
                    icon={<item.icon className="w-5 h-5" />}
                    label={item.label}
                    to={item.path}
                    badge={item.badge}
                  />
                ))}
              </SidebarNavGroup>
            ))}
          </div>
        </Sidebar>
      </div>

      {/* Main content */}
      <div className="ctf-main-content">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="p-6"
        >
          {/* Page content here */}
        </motion.div>
      </div>
    </div>
  );
};
```

---

## 11. Performance & Optimization

### Performance Targets

| Metric | Target | Priority |
|--------|--------|----------|
| **First Contentful Paint (FCP)** | <1.0s | Critical |
| **Largest Contentful Paint (LCP)** | <1.5s | Critical |
| **Time to Interactive (TTI)** | <2.0s | High |
| **Cumulative Layout Shift (CLS)** | <0.1 | High |
| **Frame Rate** | 60fps | Critical |
| **Lighthouse Score** | >95 | Medium |
| **Bundle Size (Initial)** | <200KB | High |
| **WebSocket Latency** | <100ms | Critical (Leaderboard) |

### Code Splitting

```tsx
// App.tsx - Lazy load heavy routes
import { lazy, Suspense } from 'react';
import { LoadingScreen } from '@cyber-fort-tech/nexus-ui';

// Lazy load pages
const ChallengeDetailPage = lazy(() => import('./pages/ChallengeDetailPage'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'));

// Wrap lazy routes with Suspense
<Route
  path="/challenge/:id"
  element={
    <Suspense fallback={<LoadingScreen />}>
      <ChallengeDetailPage />
    </Suspense>
  }
/>
```

### Image Optimization

```tsx
// components/OptimizedImage.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = ''
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Skeleton loader */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-white/[0.06] animate-pulse" />
      )}

      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
```

### Animation Performance

```tsx
// Use transform and opacity only for animations
// ✅ GOOD - GPU accelerated
<motion.div
  animate={{ opacity: 1, x: 100, y: 50, scale: 1.2, rotate: 45 }}
/>

// ❌ BAD - Forces repaints
<motion.div
  animate={{ width: '100%', height: '200px', top: '50px' }}
/>

// Use will-change for complex animations
.animated-element {
  will-change: transform, opacity;
}

// Clean up will-change after animation
useEffect(() => {
  const el = ref.current;
  el.style.willChange = 'transform, opacity';

  return () => {
    el.style.willChange = 'auto';
  };
}, []);
```

### WebSocket Optimization (Leaderboard)

```tsx
// services/websocket.ts
import { io, Socket } from 'socket.io-client';

class LeaderboardWebSocket {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect() {
    this.socket = io(import.meta.env.VITE_WS_URL, {
      transports: ['websocket'], // Skip long polling
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });

    this.socket.on('connect', () => {
      console.log('Leaderboard WebSocket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on('leaderboard:update', this.handleLeaderboardUpdate);

    this.socket.on('disconnect', () => {
      console.log('Leaderboard WebSocket disconnected');
    });
  }

  private handleLeaderboardUpdate = (data: any) => {
    // Throttle updates to 1 per second max
    if (this.lastUpdate && Date.now() - this.lastUpdate < 1000) {
      return;
    }
    this.lastUpdate = Date.now();

    // Update leaderboard state
    // ...
  };

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const leaderboardWS = new LeaderboardWebSocket();
```

---

## 12. Implementation Checklist

### Phase 1: Foundation (Week 1-2)

- [ ] **Install Dependencies**
  - [ ] Install `@cyber-fort-tech/nexus-ui`
  - [ ] Install `@cyber-fort-tech/nexus` (auth SDK)
  - [ ] Install `framer-motion`, `lenis`, `three`, `@react-three/fiber`
  - [ ] Install `lucide-react`, `@heroicons/react`

- [ ] **Setup Core Configuration**
  - [ ] Configure Tailwind with CTF color system
  - [ ] Load custom fonts (Orbitron, Inter, JetBrains Mono)
  - [ ] Setup Lenis smooth scrolling
  - [ ] Configure Nexus Provider for authentication
  - [ ] Create animation variants file

- [ ] **Base Layout Components**
  - [ ] Main layout with sidebar
  - [ ] Navigation system
  - [ ] Footer
  - [ ] Responsive sidebar (mobile drawer)

### Phase 2: Core Components (Week 3-4)

- [ ] **CTF Components**
  - [ ] Challenge Card component
  - [ ] Category Badge component
  - [ ] Difficulty Badge component
  - [ ] Terminal Output component
  - [ ] Leaderboard component
  - [ ] Event Countdown component

- [ ] **UI Patterns**
  - [ ] Page transition animations
  - [ ] Scroll reveal animations
  - [ ] Loading states & skeletons
  - [ ] Toast notifications
  - [ ] Modals & drawers

### Phase 3: Pages (Week 5-6)

- [ ] **Public Pages**
  - [ ] Homepage with hero section
  - [ ] Features page
  - [ ] Pricing page
  - [ ] Authentication pages (login/register)

- [ ] **Authenticated Pages**
  - [ ] Dashboard (user overview)
  - [ ] Challenge list page
  - [ ] Challenge detail page
  - [ ] Leaderboard page
  - [ ] Events page
  - [ ] Teams page

- [ ] **Admin Pages**
  - [ ] Admin dashboard
  - [ ] Challenge creator
  - [ ] User management
  - [ ] Event management

### Phase 4: Advanced Features (Week 7-8)

- [ ] **3D Effects**
  - [ ] Particle background system
  - [ ] 3D trophy/badge models
  - [ ] Animated backgrounds

- [ ] **Real-Time Features**
  - [ ] WebSocket integration
  - [ ] Live leaderboard updates
  - [ ] Real-time notifications
  - [ ] Live event status

- [ ] **Performance Optimization**
  - [ ] Code splitting
  - [ ] Image optimization
  - [ ] Animation performance tuning
  - [ ] Bundle size optimization

### Phase 5: Polish & Launch (Week 9-10)

- [ ] **Quality Assurance**
  - [ ] Cross-browser testing
  - [ ] Responsive testing (all screen sizes)
  - [ ] Accessibility audit (WCAG AA)
  - [ ] Performance testing (Lighthouse >95)

- [ ] **Documentation**
  - [ ] Component documentation
  - [ ] Setup guide for developers
  - [ ] Design system documentation
  - [ ] API integration guide

- [ ] **Launch Prep**
  - [ ] Production build optimization
  - [ ] CDN setup
  - [ ] Analytics integration
  - [ ] Error monitoring (Sentry)

---

## Quick Reference

### Color Variables

```css
--ctf-primary: #00ff41        /* Matrix green */
--ctf-secondary: #01E6DD      /* Cyan */
--ctf-tertiary: #FE8FEB       /* Pink */
--bg-primary: #0a0a0a         /* Main bg */
--bg-surface: #12121a         /* Cards */
```

### Common Animations

```tsx
// Fade in on mount
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.3 }}
/>

// Slide up
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
/>

// Hover lift
<motion.div
  whileHover={{ y: -4 }}
  transition={{ duration: 0.2 }}
/>
```

### Responsive Patterns

```scss
@include mobile { /* max-width: 639px */ }
@include tablet { /* 640px - 1023px */ }
@include laptop-13-14 { /* 1024px - 1439px */ }
@include laptop-14-15 { /* 1440px - 1679px */ }
@include laptop-16-plus { /* 1680px - 1919px */ }
@include desktop { /* 1920px+ */ }
```

---

## Conclusion

This design system provides a comprehensive foundation for building a world-class CTF platform UI that:

✅ **Uses CyberFort Nexus UI** as the component foundation
✅ **Implements cyber-themed aesthetics** optimized for CTF players
✅ **Provides smooth animations** with Framer Motion
✅ **Supports all screen sizes** from mobile to 4K displays
✅ **Delivers 60fps performance** with optimized animations and lazy loading
✅ **Integrates Lenis** for buttery-smooth scrolling
✅ **Includes 3D effects** for immersive experiences
✅ **Follows accessibility standards** (WCAG AA)

**Next Steps:**
1. Review this document with your team
2. Start with Phase 1 implementation
3. Build components incrementally
4. Test responsiveness on all target devices
5. Optimize for performance throughout

For questions or clarifications, refer to:
- Nexus UI Docs: Check nexus-ui repository
- Academy LMS Reference: `/Users/mohsinmanzoorbhat/Desktop/github/cyberfort-academy-LMS`
- Examination System Reference: `/Users/mohsinmanzoorbhat/Desktop/github/ExaminationSystem`

**Version:** 1.0
**Last Updated:** January 1, 2026
**Maintained By:** CyberFort Technologies

---

**Built with ❤️ for the CTF community**
