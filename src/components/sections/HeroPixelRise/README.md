# HeroPixelRise Component

A modern, Pixel Rise-inspired hero section with a clean light theme, 3D isometric computer illustration, and floating geometric objects.

## Overview

The **HeroPixelRise** component is a standalone hero section designed to create an impactful first impression with:

- Clean, minimal light theme (#E8E8E8 background)
- Bold, condensed typography for maximum impact
- 3D isometric computer with animated floating objects
- Prominent stats display (132% growth)
- Responsive grid layout that adapts to all screen sizes
- Smooth Framer Motion animations

## Features

### Layout Structure

The component uses a 3-column grid layout:

1. **Left Section (30-40% width)**
   - Counter indicator `[1/8]`
   - Large heading: "BUILDING DIGITAL EXPERIENCES THAT STICK"
   - Descriptive subtext
   - Two action buttons (Get Started, Contact Us)

2. **Center Section (40% width)**
   - 3D isometric computer monitor with animated screen
   - Four floating 3D objects (cubes, sphere, pyramid)
   - Ambient floating animations

3. **Right Section (20-30% width)**
   - Large stats display: "132% GROWTH"
   - Descriptive text below stats

4. **Bottom Element**
   - Large outlined text: "PIXEL RISE"
   - Scroll indicator with arrow

### Design System

- **Primary Color**: `#FF6B35` (vibrant orange)
- **Background**: `#E8E8E8` (light gray)
- **Text Colors**:
  - Primary: `#1A1A1A` (near black)
  - Secondary: `#555` (medium gray)
  - Tertiary: `#666` (light gray)
- **Typography**:
  - Bold, condensed heading fonts
  - Clean, readable body text
  - Uppercase for emphasis

### 3D Elements

All 3D objects are pure CSS/HTML with Framer Motion animations:

- **Isometric Computer**: Monitor, stand, and base with gradient styling
- **Floating Cube**: Orange gradient with 3D transform
- **Floating Sphere**: Blue gradient with radial shading
- **Floating Pyramid**: Gold triangle with drop shadow
- **Floating Cube 2**: Orange variant with different timing

### Animations

- **Page entrance**: Staggered fade-in for all sections
- **Floating objects**: Continuous y-axis and rotation animations
- **Screen pixels**: Pulsing animation on monitor screen
- **Scroll indicator**: Bouncing arrow animation
- **Button hovers**: Scale and color transitions

## Usage

### Basic Implementation

```tsx
import HeroPixelRise from '@/components/sections/HeroPixelRise'

export default function HomePage() {
  return (
    <main>
      <HeroPixelRise />
      {/* Other sections */}
    </main>
  )
}
```

### Replace Existing Hero

In `/src/app/page.tsx`:

```tsx
'use client'

import HeroPixelRise from '@/components/sections/HeroPixelRise'
import TechStack from '@/components/sections/TechStack'
import Testimonials from '@/components/sections/Testimonials/Testimonials'

export default function HomePage() {
  return (
    <main className="relative">
      <HeroPixelRise />
      <TechStack />
      <Testimonials limit={3} featured={true} />
    </main>
  )
}
```

## Customization

### Text Content

Edit in `HeroPixelRise.tsx`:

```tsx
// Counter (line ~23)
<div className={styles.counter}>[1/8]</div>

// Main heading (line ~25-30)
<h1 className={styles.heading}>
  YOUR
  <br />
  CUSTOM
  <br />
  HEADING
</h1>

// Subtext (line ~33-38)
<p className={styles.subtext}>
  Your custom description text here
</p>

// Stats (line ~137-141)
<div className={styles.statNumber}>200%</div>
<div className={styles.statLabel}>SUCCESS</div>
```

### Colors

Edit in `HeroPixelRise.module.scss`:

```scss
// Primary orange button
.primaryBtn {
  background: #ff6b35 !important; // Change this
}

// Background color
.hero {
  background: #e8e8e8; // Change this
}

// Stats accent color
.statNumber {
  color: #ff6b35; // Change this
}

// 3D object colors
.cube .cubeFace {
  background: linear-gradient(135deg, #ff6b35 0%, #ff8c5a 100%);
}

.sphere {
  background: radial-gradient(circle at 30% 30%, #4a90e2, #2c5f9e);
}

.pyramid {
  border-bottom: 60px solid #ffd700;
}
```

### Button Actions

Link buttons to your pages:

```tsx
// In HeroPixelRise.tsx
import Link from 'next/link'

// Replace Button with Link + Button
<Link href="/projects">
  <Button variant="primary" size="large" className={styles.primaryBtn}>
    Get Started
  </Button>
</Link>

<Link href="/contact">
  <Button variant="ghost" size="large" className={styles.secondaryBtn}>
    Contact Us
  </Button>
</Link>
```

### Animation Timing

Adjust Framer Motion transitions:

```tsx
// Floating objects (line ~92-99, ~106-113, etc.)
<motion.div
  animate={{ y: [-10, 10, -10] }}
  transition={{
    duration: 6, // Change this
    repeat: Infinity,
    ease: 'easeInOut',
  }}
>
```

### 3D Object Positions

Edit in `HeroPixelRise.module.scss`:

```scss
.cube1 {
  top: 10%;     // Vertical position
  left: -15%;   // Horizontal position
}

.sphere1 {
  top: 20%;
  right: -10%;
}

// Add more objects by duplicating
```

## Responsive Design

The component is fully responsive with breakpoints:

- **Desktop (> 1200px)**: Full 3-column layout
- **Tablet (768px - 1200px)**: 2-column layout, center section moves to bottom
- **Mobile (< 768px)**: Single column, stacked layout, centered text

### Mobile Optimizations

- Smaller font sizes (via `clamp()`)
- Reduced 3D object sizes
- Centered alignment
- Full-width buttons
- Adjusted spacing

## File Structure

```
HeroPixelRise/
├── HeroPixelRise.tsx              # Main component
├── HeroPixelRise.module.scss      # Styles
├── index.ts                       # Barrel export
├── example-usage.tsx              # Usage examples
└── README.md                      # This file
```

## Dependencies

- `framer-motion`: Animation library
- `lucide-react`: Icons (ArrowDown)
- `@/components/ui/Button`: Button component
- `@/lib/animation`: Animation variants

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (requires -webkit-text-stroke for outlined text)
- Mobile browsers: ✅ Full support

## Performance

- All 3D elements are CSS-only (no WebGL/Canvas)
- GPU-accelerated transforms and opacity animations
- Optimized for 60fps animations
- Minimal JavaScript bundle impact

## Accessibility

- Semantic HTML structure
- Keyboard-accessible scroll button
- ARIA-compliant (can be enhanced with aria-labels)
- Sufficient color contrast ratios

## Tips

1. **Hydration**: All animations use deterministic values (no `Math.random()` in render)
2. **Theming**: Component uses light theme by default, independent of global theme
3. **Scroll**: Scroll indicator links to `#about` section (customize as needed)
4. **3D Computer**: Pure CSS isometric design, no external assets required
5. **Large Text**: "PIXEL RISE" text uses stroke for outline effect

## Future Enhancements

Potential additions:

- [ ] Add actual IsometricComputer component import option
- [ ] Make stats counter animated (count-up effect)
- [ ] Add more 3D object variants
- [ ] Support dark theme variant
- [ ] Add particle effects background
- [ ] Parallax scroll effects
- [ ] Component prop interface for easy customization

## Credits

Inspired by the Pixel Rise design aesthetic - clean, bold, and modern.
