# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Running the Development Server
```bash
npm run dev
```
Starts Next.js development server with Turbopack on http://localhost:3000

### Building for Production
```bash
npm run build
```
Creates optimized production build with Turbopack

### Running Production Build
```bash
npm start
```
Starts production server (must build first)

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality

## Project Architecture

This is a **Next.js 15 App Router** portfolio site with Web3 aesthetics, built with TypeScript, SCSS Modules, and Framer Motion.

### Tech Stack
- **Framework**: Next.js 15.5 with App Router + Turbopack
- **Language**: TypeScript with strict type safety
- **Styling**: Tailwind CSS + SCSS Modules (hybrid approach)
- **Animations**: Framer Motion (centralized in `src/lib/animation.ts`)
- **Theming**: next-themes with CSS custom properties
- **Backend**: Next.js API routes with Nodemailer for contact form
- **Icons**: Lucide React

### Directory Structure
```
src/
├── app/                         # Next.js App Router
│   ├── globals.scss            # Global styles & CSS custom properties
│   ├── layout.tsx              # Root layout with ThemeProvider
│   ├── page.tsx                # Homepage (client component)
│   ├── types/index.ts          # Centralized TypeScript type definitions
│   └── api/contact/route.ts    # Contact form API endpoint
├── components/
│   ├── ui/                     # Reusable UI components
│   ├── sections/               # Page sections (Hero, About, Projects, Contact)
│   ├── layout/                 # Layout components (Header, Footer)
│   └── 3d/                     # FloatingElements background animations
└── lib/
    ├── animation.ts            # Framer Motion animation variants
    └── utils.ts                # Utility functions
```

### Component Structure
Each component follows this pattern:
```
ComponentName/
├── ComponentName.tsx              # React component logic
├── ComponentName.module.scss      # SCSS modules for scoped styles
└── index.ts                       # Optional barrel export
```

## Styling System

### Hybrid Approach
- **Tailwind CSS**: Used for utility classes and responsive design
- **SCSS Modules**: Used for component-specific complex styles
- **CSS Custom Properties**: Used for theming (defined in `globals.scss`)

### Theming
Themes are managed by `next-themes`. CSS custom properties are defined in `globals.scss`:
- Supports `light` and `dark` themes
- Default theme is `dark`
- Theme switching handled by `ThemeToggle` component

### Responsive Design
- Mobile-first approach
- Tailwind breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- SCSS modules use `@include responsive()` mixin pattern

## Animation System

All animations are defined in `src/lib/animation.ts` as Framer Motion `Variants`:

### Common Patterns
- **Page transitions**: `pageTransition`
- **Stagger containers**: `staggerContainer` (for sequential child animations)
- **Entrance animations**: `fadeInUp`, `fadeInDown`, `fadeInLeft`, `fadeInRight`
- **Hover states**: `hoverScale`, `hoverGlow`
- **Ambient motion**: `floating`, `pulse`

### Usage Example
```typescript
<motion.div
  variants={staggerContainer}
  initial="initial"
  whileInView="animate"
  viewport={{ once: true, amount: 0.3 }}
>
  <motion.h2 variants={fadeInUp}>Title</motion.h2>
</motion.div>
```

### Critical: Hydration
The `FloatingElements` component uses **predefined positions** instead of `Math.random()` to prevent SSR/client hydration mismatches. When adding random elements, use deterministic calculations:
```typescript
// ❌ Causes hydration errors
Math.random() * 100

// ✅ Deterministic but appears random
(index * 23.7 + 15.3) % 100
```

## Type System

All TypeScript types are centralized in `src/app/types/index.ts`:
- **Project types**: `Project`, `Technology`, `ProjectCategory`, `ProjectStatus`
- **Contact types**: `ContactFormData`, `ContactInfo`, `SocialLink`
- **Component props**: `ButtonProps`, `CardProps`
- **Web3 types**: `BlockchainNetwork`, `SmartContract`, `Tokenomics`

Always import types from this central file.

## Contact Form Backend

The contact form API is at `src/app/api/contact/route.ts`:
- Accepts POST requests with `ContactFormData`
- Sends two emails: one to you, one auto-reply to sender
- Uses Nodemailer with SMTP configuration from environment variables

### Required Environment Variables
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=hello@yourname.com
```

See `.env.example` for full configuration options.

## Key Design Patterns

### 1. Client Components
The homepage (`src/app/page.tsx`) is a client component (`'use client'`) because it uses Framer Motion. Most sections are client components for interactivity.

### 2. SCSS Module Imports
When importing SCSS variables in modules:
```scss
@import '../../../styles/variables.scss';

.component {
  background: var(--bg-card);
}
```

### 3. Animation Coordination
- Use `staggerContainer` on parent elements
- Apply specific animation variants (`fadeInUp`, etc.) to children
- Set `viewport={{ once: true }}` to animate only on first scroll into view

### 4. Semantic Sections
Each major page section (Hero, About, Projects, Contact) is:
- Wrapped in a semantic `<section>` tag
- Animated with Framer Motion variants
- Self-contained with its own styles and logic

## Common Development Tasks

### Adding a New Section
1. Create folder in `src/components/sections/SectionName/`
2. Create `SectionName.tsx` and `SectionName.module.scss`
3. Import and use animation variants from `src/lib/animation.ts`
4. Add to `src/app/page.tsx` within the `<main>` element
5. Update Header navigation if needed

### Adding New Animations
1. Define variant in `src/lib/animation.ts`
2. Export with descriptive name
3. Import and use in component

### Updating Themes
1. Modify CSS custom properties in `src/app/globals.scss`
2. Ensure both `.light` and `.dark` theme classes are updated
3. Use `var(--variable-name)` in styles

### Modifying Contact Form
1. Update types in `src/app/types/index.ts` (`ContactFormData`)
2. Update validation in `src/app/api/contact/route.ts`
3. Update email templates in the same file
4. Update form component in `src/components/sections/Contact/Contact.tsx`

## Performance Considerations

### Animations
- Use `transform` and `opacity` for 60fps animations (GPU-accelerated)
- Avoid animating `width`, `height`, `top`, `left` (layout-thrashing)
- Clean up animations in `useEffect` cleanup functions

### Code Splitting
- Next.js automatically code-splits pages
- Use dynamic imports for heavy components:
  ```typescript
  const HeavyComponent = dynamic(() => import('./HeavyComponent'))
  ```

### Images
- Use Next.js `<Image>` component for automatic optimization
- Place images in `/public` directory
- Always specify `width` and `height` attributes

## Important Notes

- **Turbopack**: This project uses Turbopack (Next.js's new bundler) for both dev and build
- **Font Loading**: Inter and JetBrains Mono are loaded via `next/font/google` in `layout.tsx`
- **suppressHydrationWarning**: Added to `<html>` tag to prevent theme-related hydration warnings
- **Type Safety**: Always define TypeScript interfaces for props and data structures
- **SCSS vs Tailwind**: Use Tailwind for utilities and layout, SCSS modules for complex component-specific styles
