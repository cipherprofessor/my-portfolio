# Quick Start Guide - IsometricBlockchain

Get your isometric blockchain visualization up and running in 2 minutes.

## 1. Basic Usage (Copy & Paste)

Add this to any page or component:

```tsx
'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas'
import IsometricBlockchain from '@/components/3d/IsometricBlockchain'

export default function Page() {
  return (
    <section className="relative h-screen">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 to-blue-950">
        <ThreeCanvas>
          <IsometricBlockchain />
        </ThreeCanvas>
      </div>

      {/* Your Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <h1 className="text-6xl font-bold text-white">
          Your Content Here
        </h1>
      </div>
    </section>
  )
}
```

That's it! You now have a working isometric blockchain visualization.

## 2. Recommended Hero Section Setup

For best results in a hero section:

```tsx
'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas'
import IsometricBlockchain from '@/components/3d/IsometricBlockchain'
import { BLOCKCHAIN_PRESETS } from '@/components/3d/IsometricBlockchain/types'

export default function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas performanceMode="auto">
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS.professional} />
        </ThreeCanvas>
      </div>

      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/90 -z-5" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-5xl text-center">
          <h1 className="text-7xl font-bold text-white mb-6">
            Blockchain Developer
          </h1>
          <p className="text-xl text-cyan-300 mb-8">
            Building decentralized solutions
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold">
              View Projects
            </button>
            <button className="px-8 py-3 border border-cyan-500/50 text-cyan-400 rounded-lg font-semibold">
              Contact
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

## 3. Update Your Existing Hero Component

If you already have a Hero component at `src/components/sections/Hero/Hero.tsx`:

### Option A: Replace Background
Replace your existing background with:

```tsx
<div className="absolute inset-0 -z-10">
  <ThreeCanvas>
    <IsometricBlockchain />
  </ThreeCanvas>
</div>
```

### Option B: Add Alongside Existing
Add as an additional layer:

```tsx
{/* Existing background */}
<div className="absolute inset-0 -z-20">
  {/* Your existing background */}
</div>

{/* New 3D layer */}
<div className="absolute inset-0 -z-10 opacity-60">
  <ThreeCanvas>
    <IsometricBlockchain />
  </ThreeCanvas>
</div>
```

## 4. Customization Presets

Use presets for instant styling:

```tsx
import { BLOCKCHAIN_PRESETS } from '@/components/3d/IsometricBlockchain/types'

// Professional corporate look
<IsometricBlockchain {...BLOCKCHAIN_PRESETS.professional} />

// High energy
<IsometricBlockchain {...BLOCKCHAIN_PRESETS.energetic} />

// Minimal/subtle
<IsometricBlockchain {...BLOCKCHAIN_PRESETS.minimal} />

// Mobile optimized
<IsometricBlockchain {...BLOCKCHAIN_PRESETS.mobile} />
```

## 5. Manual Customization

Fine-tune individual properties:

```tsx
<IsometricBlockchain
  nodeCount={7}          // More nodes = denser network
  animationSpeed={1.5}   // Faster particle movement
  glowIntensity={2}      // Brighter glows
  showGrid={true}        // Show/hide grid
/>
```

## 6. Performance Tips

### For Mobile
```tsx
<ThreeCanvas performanceMode="auto">
  <IsometricBlockchain {...BLOCKCHAIN_PRESETS.mobile} />
</ThreeCanvas>
```

### For Desktop Only
```tsx
{/* Hide on mobile, show on desktop */}
<div className="hidden lg:block absolute inset-0 -z-10">
  <ThreeCanvas>
    <IsometricBlockchain {...BLOCKCHAIN_PRESETS.energetic} />
  </ThreeCanvas>
</div>

{/* Mobile fallback - static gradient */}
<div className="lg:hidden absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 to-blue-950" />
```

## 7. Common Issues

### Component not rendering?
- Make sure you're using `'use client'` directive at the top of your file
- Check that the parent container has a height (e.g., `h-screen` or `min-h-screen`)

### Performance issues?
- Use `BLOCKCHAIN_PRESETS.mobile` for better performance
- Set `performanceMode="low"` on `ThreeCanvas`
- Reduce `nodeCount` to 5

### Colors not matching your theme?
- The component uses cyan/blue by default
- Adjust background gradients to match your color scheme
- Future: Custom color schemes (see types.ts)

## 8. Testing

Quick test in development:

```bash
npm run dev
```

Navigate to your page and you should see the isometric blockchain network animating smoothly.

## Next Steps

- See `README.md` for full documentation
- Check `example-usage.tsx` for complete examples
- View `presets-usage.tsx` for advanced preset usage
- Explore `types.ts` for all available options

## Support

If you encounter issues:
1. Ensure all dependencies are installed: `npm install`
2. Clear Next.js cache: `rm -rf .next`
3. Rebuild: `npm run build`
4. Check browser console for Three.js errors

## What You Get

- Isometric camera view (professional, technical look)
- 7 glowing blockchain nodes (customizable)
- Animated particle connections
- Floating and rotation animations
- Cyan/blue color scheme
- Optional grid background
- SSR-safe (no hydration errors)
- Optimized performance
- Accessibility support (respects prefers-reduced-motion)

Enjoy your new blockchain visualization!
