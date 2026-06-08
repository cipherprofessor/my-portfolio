# HeroPixelRise - Quick Start Guide

## Installation Complete! ✓

Your new HeroPixelRise component is ready to use at:
`/src/components/sections/HeroPixelRise/`

## What You Got

```
HeroPixelRise/
├── HeroPixelRise.tsx              ← Main React component
├── HeroPixelRise.module.scss      ← Styles (SCSS Modules)
├── index.ts                       ← Barrel export
├── example-usage.tsx              ← Integration examples
├── README.md                      ← Full documentation
└── QUICK_START.md                 ← This file
```

## Use It in 3 Steps

### Step 1: Import

```tsx
import HeroPixelRise from '@/components/sections/HeroPixelRise'
```

### Step 2: Add to Your Page

In `/src/app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <main>
      <HeroPixelRise />
      {/* Your other sections */}
    </main>
  )
}
```

### Step 3: Run Dev Server

```bash
npm run dev
```

Visit http://localhost:3000 to see your new hero section!

## What It Looks Like

### Desktop Layout (3 columns)
```
┌────────────────────────────────────────────────────────┐
│  [1/8]                                      132%       │
│                                            GROWTH      │
│  BUILDING        ┌──────────┐                          │
│  DIGITAL         │ COMPUTER │   Average client...      │
│  EXPERIENCES     │          │                          │
│  THAT STICK      │  SCREEN  │                          │
│                  └──────────┘                          │
│  Description...   FLOATY 3D                            │
│                   OBJECTS                              │
│  [Get Started] [Contact Us]                            │
│                                                         │
│                  PIXEL RISE                            │
│                     ↓ Scroll                           │
└────────────────────────────────────────────────────────┘
```

### Mobile Layout (stacked)
```
┌──────────────┐
│   [1/8]      │
│              │
│  BUILDING    │
│  DIGITAL     │
│  EXPERIENCES │
│  THAT STICK  │
│              │
│ Description  │
│              │
│[Get Started] │
│[Contact Us]  │
│              │
│   132%       │
│  GROWTH      │
│              │
│  ┌────────┐  │
│  │COMPUTER│  │
│  └────────┘  │
│   FLOATY     │
│              │
│ PIXEL RISE   │
│   ↓ Scroll   │
└──────────────┘
```

## Key Features

- ✅ **Light Theme**: Clean #E8E8E8 background
- ✅ **Orange Accent**: #FF6B35 primary color
- ✅ **3D Computer**: Pure CSS isometric design
- ✅ **Floating Objects**: 4 animated 3D shapes
- ✅ **Stats Display**: 132% growth prominently shown
- ✅ **Fully Responsive**: Mobile, tablet, desktop
- ✅ **Smooth Animations**: Framer Motion powered
- ✅ **Zero Dependencies**: No images or assets needed

## Quick Customization

### Change Colors
Edit `/src/components/sections/HeroPixelRise/HeroPixelRise.module.scss`:

```scss
// Line ~5: Background
.hero {
  background: #e8e8e8; // ← Change this
}

// Line ~83: Primary button
.primaryBtn {
  background: #ff6b35 !important; // ← Change this
}

// Line ~325: Stats
.statNumber {
  color: #ff6b35; // ← Change this
}
```

### Change Text
Edit `/src/components/sections/HeroPixelRise/HeroPixelRise.tsx`:

```tsx
// Line ~23: Heading
<h1 className={styles.heading}>
  YOUR
  <br />
  CUSTOM
  <br />
  TEXT
</h1>

// Line ~137: Stats
<div className={styles.statNumber}>200%</div>
<div className={styles.statLabel}>SUCCESS</div>
```

### Link Buttons
Edit `/src/components/sections/HeroPixelRise/HeroPixelRise.tsx`:

```tsx
// Add imports
import Link from 'next/link'

// Wrap buttons (line ~42-48)
<Link href="/projects">
  <Button variant="primary">Get Started</Button>
</Link>
```

## Responsive Breakpoints

- **Desktop**: > 1200px - Full 3-column layout
- **Tablet**: 768px - 1200px - 2 columns, centered 3D
- **Mobile**: < 768px - Single column, stacked

## Color Palette

```
Primary Orange:     #FF6B35
Background Gray:    #E8E8E8
Dark Text:          #1A1A1A
Medium Gray:        #555555
Light Gray:         #666666
Computer Blue:      #4A90E2
Pyramid Gold:       #FFD700
```

## Need Help?

- 📖 See `README.md` for full documentation
- 💡 See `example-usage.tsx` for integration examples
- 🎨 Customize in `HeroPixelRise.module.scss`
- ⚙️ Edit content in `HeroPixelRise.tsx`

## Next Steps

1. **Customize the text** to match your brand
2. **Adjust colors** to your design system
3. **Link buttons** to your actual pages
4. **Modify stats** to show your metrics
5. **Test on mobile** to ensure responsiveness

## Tips

💡 **No Math.random()**: All animations are deterministic for SSR compatibility
💡 **Light Theme**: This component uses a light background by default
💡 **Pure CSS 3D**: No WebGL or Canvas required
💡 **60fps**: All animations use GPU-accelerated properties

---

**Ready to go!** Import and use HeroPixelRise in your pages. 🚀
