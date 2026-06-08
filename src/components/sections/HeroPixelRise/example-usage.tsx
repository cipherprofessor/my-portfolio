/**
 * EXAMPLE USAGE: HeroPixelRise Component
 *
 * This file demonstrates how to integrate the HeroPixelRise component
 * into your Next.js application.
 */

// ============================================================================
// OPTION 1: Replace existing Hero in src/app/page.tsx
// ============================================================================

/*
'use client'

import HeroPixelRise from '@/components/sections/HeroPixelRise'
import TechStack from '@/components/sections/TechStack'
import Testimonials from '@/components/sections/Testimonials/Testimonials'

export default function HomePage() {
  return (
    <main className="relative">
      {/* Replace current hero with HeroPixelRise */}
      <HeroPixelRise />

      {/* Keep other sections */}
      <TechStack />
      <Testimonials limit={3} featured={true} />
    </main>
  )
}
*/

// ============================================================================
// OPTION 2: Use as standalone page (e.g., src/app/pixel-rise/page.tsx)
// ============================================================================

/*
'use client'

import HeroPixelRise from '@/components/sections/HeroPixelRise'

export default function PixelRisePage() {
  return (
    <main>
      <HeroPixelRise />
    </main>
  )
}
*/

// ============================================================================
// OPTION 3: Import and use with custom props (when extended)
// ============================================================================

/*
import HeroPixelRise from '@/components/sections/HeroPixelRise'

export default function CustomPage() {
  return (
    <div>
      <HeroPixelRise />
      {/* Add more sections below */}
    </div>
  )
}
*/

// ============================================================================
// CUSTOMIZATION GUIDE
// ============================================================================

/*
To customize the HeroPixelRise component:

1. TEXT CONTENT:
   - Edit the heading text in HeroPixelRise.tsx (line ~23-28)
   - Update subtext and descriptions (line ~31-35)
   - Modify stats values and labels (line ~132-135)

2. COLORS:
   - Primary orange: #ff6b35 (defined in .primaryBtn, .statNumber)
   - Background: #e8e8e8 (defined in .hero)
   - Update these in HeroPixelRise.module.scss

3. BUTTONS:
   - "Get Started" uses variant="primary"
   - "Contact Us" uses variant="ghost"
   - Link them to your actual pages by updating onClick handlers

4. 3D ELEMENTS:
   - Adjust floating object positions in .floatingObject classes
   - Modify animation speeds in motion.div transition props
   - Change object colors in .cube, .sphere, .pyramid styles

5. RESPONSIVE BREAKPOINTS:
   - Mobile: max-width: 768px
   - Tablet: max-width: 1200px
   - Adjust in HeroPixelRise.module.scss media queries

6. ANIMATIONS:
   - Uses Framer Motion variants from @/lib/animation
   - Customize animation timing in component props
   - Add new variants for different effects
*/

export {}
