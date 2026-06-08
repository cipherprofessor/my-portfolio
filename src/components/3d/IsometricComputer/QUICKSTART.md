# Quick Start Guide - IsometricComputer

Get the playful 3D isometric computer running in your page in 5 minutes!

## 1. Basic Integration (Copy & Paste)

Create a new page or add to an existing one:

```tsx
'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import IsometricComputer from '@/components/3d/IsometricComputer'

export default function MyPage() {
  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer />
      </ThreeCanvas>
    </div>
  )
}
```

**That's it!** Your computer will appear with default settings.

## 2. Hero Section Integration

Add to your hero section as a background:

```tsx
'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import IsometricComputer from '@/components/3d/IsometricComputer'

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <ThreeCanvas>
          <IsometricComputer />
        </ThreeCanvas>
      </div>

      {/* Your Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">
            Creative Developer
          </h1>
          <p className="text-xl">
            Building playful digital experiences
          </p>
        </div>
      </div>
    </section>
  )
}
```

## 3. Using Presets (Recommended)

Choose a preset for instant styling:

```tsx
'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import IsometricComputer from '@/components/3d/IsometricComputer'
import { COMPUTER_PRESETS } from '@/components/3d/IsometricComputer/presets'

export default function MyPage() {
  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer {...COMPUTER_PRESETS.energetic} />
      </ThreeCanvas>
    </div>
  )
}
```

**Available presets:**
- `energetic` - Fast & fun (great for portfolios)
- `calm` - Slow & gentle (great for professional sites)
- `minimal` - Clean, no decorations
- `hero` - Perfect for landing pages
- `mobile` - Optimized for mobile devices

## 4. Mobile Optimization

Make it responsive:

```tsx
'use client'

import { useState, useEffect } from 'react'
import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import IsometricComputer from '@/components/3d/IsometricComputer'
import { getResponsivePreset } from '@/components/3d/IsometricComputer/presets'

export default function MyPage() {
  const [preset, setPreset] = useState(getResponsivePreset(1920))

  useEffect(() => {
    setPreset(getResponsivePreset(window.innerWidth))

    const handleResize = () => {
      setPreset(getResponsivePreset(window.innerWidth))
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer {...preset} />
      </ThreeCanvas>
    </div>
  )
}
```

## 5. Custom Configuration

Fine-tune to your needs:

```tsx
<IsometricComputer
  animationSpeed={1.5}          // 0.5 = slow, 2 = fast
  screenGlowIntensity={2}       // 1 = dim, 3 = bright
  showFloatingObjects={true}    // true/false
  floatingObjectCount={12}      // 0-15 recommended
/>
```

## Common Use Cases

### Portfolio Hero

```tsx
<IsometricComputer {...COMPUTER_PRESETS.hero} />
```

### About Page

```tsx
<IsometricComputer {...COMPUTER_PRESETS.calm} />
```

### Mobile Device

```tsx
<IsometricComputer {...COMPUTER_PRESETS.mobile} />
```

### Background Decoration

```tsx
<IsometricComputer {...COMPUTER_PRESETS.ambient} />
```

## Tips & Tricks

### 1. Container Must Have Height

```tsx
// ✅ Good - has defined height
<div className="w-full h-screen">
  <ThreeCanvas>
    <IsometricComputer />
  </ThreeCanvas>
</div>

// ✅ Also good
<div className="w-full h-[600px]">
  <ThreeCanvas>
    <IsometricComputer />
  </ThreeCanvas>
</div>

// ❌ Bad - no height, won't show
<div className="w-full">
  <ThreeCanvas>
    <IsometricComputer />
  </ThreeCanvas>
</div>
```

### 2. Performance on Mobile

Always reduce effects on mobile:

```tsx
const isMobile = window.innerWidth < 768

<IsometricComputer
  showFloatingObjects={!isMobile}
  floatingObjectCount={isMobile ? 0 : 8}
  animationSpeed={isMobile ? 0.5 : 1}
/>
```

### 3. Background Colors

Pair with warm backgrounds:

```tsx
<div className="w-full h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
  <ThreeCanvas>
    <IsometricComputer />
  </ThreeCanvas>
</div>
```

### 4. Z-Index Layering

Put content over the 3D scene:

```tsx
<div className="relative w-full h-screen">
  {/* 3D Background - z-0 */}
  <div className="absolute inset-0 z-0">
    <ThreeCanvas>
      <IsometricComputer />
    </ThreeCanvas>
  </div>

  {/* Content - z-10 */}
  <div className="relative z-10">
    Your content here
  </div>
</div>
```

## Troubleshooting

### Not Visible?
- Check container has height: `h-screen` or `h-[600px]`
- Check z-index if using overlay

### Too Slow?
- Use `COMPUTER_PRESETS.mobile`
- Reduce `floatingObjectCount`
- Set `showFloatingObjects={false}`

### Too Fast?
- Lower `animationSpeed` to 0.5-0.7
- Use `COMPUTER_PRESETS.calm`

### Screen Too Bright?
- Lower `screenGlowIntensity` to 1.0

### Screen Too Dim?
- Increase `screenGlowIntensity` to 2.5

## Next Steps

- Explore `example-usage.tsx` for more examples
- Check `presets.ts` for all preset options
- Read `README.md` for complete documentation

## Need Help?

Check these files:
- `README.md` - Full documentation
- `example-usage.tsx` - Multiple integration examples
- `presets-usage.tsx` - Preset examples
- `types.ts` - TypeScript definitions

Happy coding! 🚀
