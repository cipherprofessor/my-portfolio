# IsometricComputer Component - Complete Summary

## Overview

A playful 3D isometric computer component inspired by Pixel Rise design, built with Three.js and React Three Fiber. Features a retro computer setup with monitor, keyboard, mouse, and floating decorative objects in warm orange/yellow tones.

## File Structure

```
src/components/3d/IsometricComputer/
├── IsometricComputer.tsx       # Main component (10.4 KB)
├── index.ts                    # Barrel exports
├── types.ts                    # TypeScript type definitions
├── presets.ts                  # Preset configurations
├── example-usage.tsx           # Usage examples
├── presets-usage.tsx          # Preset usage examples
├── README.md                   # Full documentation
├── QUICKSTART.md              # Quick start guide
└── COMPONENT_SUMMARY.md       # This file
```

## Key Features

✅ **Isometric View** - True orthographic projection
✅ **Warm Colors** - Orange/yellow palette (#FF6B35, #FFB84D, #FDE4A6)
✅ **Playful Design** - Chunky, rounded, agency-style aesthetic
✅ **Glowing Screen** - Pulsing light blue screen effect
✅ **Subtle Animations** - Floating, rotating, wiggling
✅ **Matte Materials** - Clay-like, non-reflective surfaces
✅ **Floating Objects** - Optional decorative geometric shapes
✅ **Performance Optimized** - Memoized components
✅ **SSR Safe** - Deterministic rendering (no Math.random)
✅ **Fully Typed** - Complete TypeScript support

## Component Architecture

### Main Components
- **IsometricComputer** - Root component orchestrating all parts
- **Monitor** - Screen with glowing display and pulsing animation
- **Keyboard** - Retro keyboard with 48 individual keys
- **Mouse** - Computer mouse with subtle wiggle animation
- **Desk** - Simple desk surface base
- **FloatingObject** - Decorative spheres, boxes, and tori

### Camera Setup
- **Type**: Orthographic (not perspective)
- **Position**: [8, 6, 8]
- **Rotation**: [-π/6, π/4, 0]
- **Zoom**: 60

### Lighting System
1. Ambient light (0.4 intensity)
2. Main directional light (white, 0.8 intensity)
3. Secondary directional light (orange, 0.3 intensity)
4. Screen glow point light 1 (cyan, front)
5. Screen glow point light 2 (cyan, back)
6. Fog for atmospheric depth

## Props API

```typescript
interface IsometricComputerProps {
  animationSpeed?: number           // Default: 1
  screenGlowIntensity?: number      // Default: 1.5
  showFloatingObjects?: boolean     // Default: true
  floatingObjectCount?: number      // Default: 8
}
```

## Available Presets

| Preset | Speed | Glow | Objects | Use Case |
|--------|-------|------|---------|----------|
| `default` | 1 | 1.5 | 8 | General purpose |
| `energetic` | 1.5 | 2 | 12 | Creative portfolios |
| `calm` | 0.6 | 1.2 | 6 | Professional sites |
| `minimal` | 0.8 | 1 | 0 | Clean, focused |
| `playful` | 2 | 2.5 | 15 | Maximum fun |
| `subtle` | 0.4 | 0.8 | 4 | Text-heavy pages |
| `mobile` | 0.5 | 1 | 0 | Mobile devices |
| `hero` | 1.2 | 1.8 | 10 | Landing pages |
| `focus` | 0.7 | 2.5 | 0 | Product demos |
| `ambient` | 0.5 | 1 | 8 | Backgrounds |

## Quick Start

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

## Color Palette

| Color Name | Hex Code | RGB | Usage |
|------------|----------|-----|-------|
| Primary Orange | `#FF6B35` | 255, 107, 53 | Monitor, mouse, desk |
| Secondary Yellow | `#FFB84D` | 255, 184, 77 | Keyboard, buttons |
| Accent Light Yellow | `#FDE4A6` | 253, 228, 166 | Keys, highlights |
| Screen Cyan | `#7dd3fc` | 125, 211, 252 | Monitor display |

## Performance Guidelines

### Desktop (60 FPS target)
- Floating objects: 8-12
- Animation speed: 1-1.5
- Screen glow: 1.5-2

### Tablet (60 FPS target)
- Floating objects: 6-8
- Animation speed: 0.8-1
- Screen glow: 1.2-1.5

### Mobile (30-60 FPS target)
- Floating objects: 0-4
- Animation speed: 0.5-0.8
- Screen glow: 1-1.2

## Animation Details

### Floating Animation
- **Type**: Sine wave Y-axis movement
- **Range**: ±0.1 units (main group), ±0.4 units (objects)
- **Speed**: Configurable via `animationSpeed` prop

### Screen Glow Pulse
- **Type**: Emissive intensity modulation
- **Range**: 1.5 ± 0.3 (default)
- **Frequency**: 1.5 Hz

### Rotation Animations
- **Monitor**: Static (no rotation)
- **Keyboard**: Static with tilt (-0.1 radians)
- **Mouse**: Wiggle on Z-axis (±0.05 radians)
- **Floating Objects**: Multi-axis rotation

## Integration Examples

### 1. Hero Section Background
```tsx
<section className="relative h-screen">
  <div className="absolute inset-0">
    <ThreeCanvas>
      <IsometricComputer {...COMPUTER_PRESETS.hero} />
    </ThreeCanvas>
  </div>
  <div className="relative z-10">
    {/* Your content */}
  </div>
</section>
```

### 2. Side-by-Side Layout
```tsx
<div className="grid lg:grid-cols-2">
  <div>{/* Content */}</div>
  <div>
    <ThreeCanvas>
      <IsometricComputer {...COMPUTER_PRESETS.calm} />
    </ThreeCanvas>
  </div>
</div>
```

### 3. Responsive
```tsx
import { getResponsivePreset } from '@/components/3d/IsometricComputer/presets'

const preset = getResponsivePreset(window.innerWidth)
<IsometricComputer {...preset} />
```

## Technical Specifications

### Dependencies
- `@react-three/fiber` ^9.5.0
- `@react-three/drei` ^10.7.7
- `three` ^0.182.0

### Bundle Size Impact
- Component: ~10 KB
- Types: ~1 KB
- Presets: ~4 KB
- **Total**: ~15 KB (before gzip)

### Browser Support
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 12+)
- Mobile: ✅ With performance optimizations

## Best Practices

1. **Always use ThreeCanvas wrapper**
2. **Set container dimensions** (`h-screen` or fixed height)
3. **Use presets for consistency**
4. **Optimize for mobile** (reduce objects, slower animations)
5. **Respect reduced motion preferences** (handled by ThreeCanvas)
6. **Use appropriate z-index** for overlays
7. **Test on actual devices** for performance

## Accessibility

- ✅ Respects `prefers-reduced-motion`
- ✅ Properly hidden from screen readers (decorative)
- ✅ Uses semantic ARIA attributes
- ✅ No keyboard traps
- ✅ Works without JavaScript (graceful degradation via ThreeCanvas)

## Documentation Files

| File | Purpose | Size |
|------|---------|------|
| `README.md` | Complete documentation | 9.1 KB |
| `QUICKSTART.md` | 5-minute getting started | 4.6 KB |
| `COMPONENT_SUMMARY.md` | This file | 6.8 KB |
| `example-usage.tsx` | Integration examples | 4.5 KB |
| `presets-usage.tsx` | Preset examples | 6.3 KB |

## Support & Resources

- **Full Docs**: `README.md`
- **Quick Start**: `QUICKSTART.md`
- **Examples**: `example-usage.tsx`, `presets-usage.tsx`
- **Types**: `types.ts`
- **Presets**: `presets.ts`

## Credits

- **Design Inspiration**: Pixel Rise agency aesthetic
- **Built With**: React Three Fiber, Three.js, @react-three/drei
- **Author**: Part of Web3 Portfolio project
- **License**: See main project license

## Version

- **Component Version**: 1.0.0
- **Last Updated**: 2026-01-05
- **Compatibility**: Next.js 15+, React 19+

---

**Ready to use!** Start with `QUICKSTART.md` for immediate integration.
