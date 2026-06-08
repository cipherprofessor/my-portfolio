# IsometricComputer Component

A playful 3D isometric computer setup inspired by Pixel Rise design aesthetics. Features a retro computer with monitor, keyboard, and mouse rendered in warm orange/yellow tones with floating decorative objects.

![IsometricComputer Preview](preview.png)

## Features

- **Isometric View**: Uses orthographic camera for true isometric perspective
- **Warm Color Palette**: Orange/yellow color scheme (#FF6B35, #FFB84D, #FDE4A6)
- **Playful Design**: Chunky, agency-style proportions with rounded edges
- **Glowing Screen**: Light blue screen with pulsing glow effect
- **Subtle Animations**: Floating, rotating, and wiggling animations
- **Matte Materials**: Clay-like, non-reflective surfaces
- **Floating Objects**: Optional decorative geometric shapes
- **Performance Optimized**: Memoized components and deterministic rendering
- **SSR Safe**: No Math.random() for hydration compatibility

## Installation

This component is already part of the project. No additional installation needed.

## Basic Usage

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

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `animationSpeed` | `number` | `1` | Speed multiplier for all animations |
| `screenGlowIntensity` | `number` | `1.5` | Intensity of the screen's glow effect |
| `showFloatingObjects` | `boolean` | `true` | Whether to show floating decorative objects |
| `floatingObjectCount` | `number` | `8` | Number of floating objects to display |

## Advanced Usage

### Using Presets

Import and use predefined presets for common scenarios:

```tsx
import IsometricComputer from '@/components/3d/IsometricComputer'
import { COMPUTER_PRESETS } from '@/components/3d/IsometricComputer/presets'

// Energetic preset - fast animations, more objects
<IsometricComputer {...COMPUTER_PRESETS.energetic} />

// Calm preset - slow, gentle animations
<IsometricComputer {...COMPUTER_PRESETS.calm} />

// Minimal preset - no floating objects
<IsometricComputer {...COMPUTER_PRESETS.minimal} />
```

Available presets:
- `default` - Balanced animations and effects
- `energetic` - Fast animations, more objects
- `calm` - Slow, gentle animations
- `minimal` - Clean, no decorations
- `playful` - Maximum fun and energy
- `subtle` - Very gentle, almost static
- `mobile` - Performance-optimized for mobile
- `hero` - Optimized for hero sections
- `focus` - Draw attention to the screen
- `ambient` - Background decoration

### Custom Configuration

```tsx
<IsometricComputer
  animationSpeed={1.5}
  screenGlowIntensity={2}
  showFloatingObjects={true}
  floatingObjectCount={12}
/>
```

### Responsive Usage

```tsx
import { getResponsivePreset } from '@/components/3d/IsometricComputer/presets'

function ResponsiveComputer() {
  const preset = getResponsivePreset(window.innerWidth)

  return (
    <ThreeCanvas>
      <IsometricComputer {...preset} />
    </ThreeCanvas>
  )
}
```

### Hero Section Integration

```tsx
<section className="relative w-full h-screen overflow-hidden">
  {/* Background 3D Scene */}
  <div className="absolute inset-0 z-0">
    <ThreeCanvas>
      <IsometricComputer {...COMPUTER_PRESETS.hero} />
    </ThreeCanvas>
  </div>

  {/* Content overlay */}
  <div className="relative z-10 flex items-center justify-center h-full">
    <h1 className="text-6xl font-bold text-white">
      Creative Developer
    </h1>
  </div>
</section>
```

### Side-by-Side Layout

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
  {/* Content */}
  <div className="p-12">
    <h2>About Me</h2>
    <p>Your content here...</p>
  </div>

  {/* 3D Scene */}
  <div className="bg-gradient-to-br from-amber-100 to-orange-100">
    <ThreeCanvas>
      <IsometricComputer {...COMPUTER_PRESETS.calm} />
    </ThreeCanvas>
  </div>
</div>
```

## Components Breakdown

### Main Components

- **IsometricComputer** - Main component that orchestrates all parts
- **Monitor** - Screen display with glowing effect
- **Keyboard** - Retro keyboard with individual keys
- **Mouse** - Computer mouse with wiggle animation
- **Desk** - Simple desk surface
- **FloatingObject** - Decorative geometric shapes

### Lighting Setup

The component uses multiple lights for depth:
- Ambient light for base illumination
- Two directional lights for shadows
- Two point lights for screen glow effect
- Fog for atmospheric depth

## Color Scheme

| Element | Color | Hex Code | Usage |
|---------|-------|----------|-------|
| Primary | Orange | `#FF6B35` | Monitor casing, mouse, desk |
| Secondary | Yellow | `#FFB84D` | Keyboard, buttons, accents |
| Accent | Light Yellow | `#FDE4A6` | Keys, details, base |
| Screen | Sky Blue | `#7dd3fc` | Monitor display glow |

## Performance Optimization

### Best Practices

1. **Mobile Optimization**
   ```tsx
   const isMobile = window.innerWidth < 768

   <IsometricComputer
     animationSpeed={isMobile ? 0.5 : 1}
     showFloatingObjects={!isMobile}
     floatingObjectCount={isMobile ? 4 : 8}
   />
   ```

2. **Use ThreeCanvas Performance Modes**
   ```tsx
   <ThreeCanvas performanceMode="low">
     <IsometricComputer {...COMPUTER_PRESETS.mobile} />
   </ThreeCanvas>
   ```

3. **Reduce Floating Objects**
   - Desktop: 8-12 objects
   - Tablet: 6-8 objects
   - Mobile: 0-4 objects

4. **Lower Animation Speed**
   - Slower animations = better performance
   - Use 0.5-0.8 for mobile devices

### Performance Metrics

- **Desktop (60 FPS)**: 8-12 floating objects, full effects
- **Tablet (60 FPS)**: 6-8 floating objects, standard effects
- **Mobile (30-60 FPS)**: 0-4 floating objects, reduced effects

## Accessibility

The component respects user preferences:
- **Reduced Motion**: ThreeCanvas automatically handles prefers-reduced-motion
- **Semantic HTML**: Uses appropriate ARIA attributes
- **Screen Reader**: Properly hidden from screen readers (decorative)

## Browser Compatibility

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support (iOS 12+)
- **Mobile**: Full support (with performance considerations)

## Troubleshooting

### Component not visible

Ensure the container has defined dimensions:
```tsx
<div className="w-full h-screen"> {/* or fixed height like h-[600px] */}
  <ThreeCanvas>
    <IsometricComputer />
  </ThreeCanvas>
</div>
```

### Poor performance on mobile

Use the mobile preset:
```tsx
<IsometricComputer {...COMPUTER_PRESETS.mobile} />
```

### Hydration errors

The component uses deterministic positioning (no Math.random), so this should not occur. If it does, ensure you're using the latest version.

### Screen glow too bright/dim

Adjust the intensity:
```tsx
<IsometricComputer screenGlowIntensity={1.0} /> {/* Dimmer */}
<IsometricComputer screenGlowIntensity={2.5} /> {/* Brighter */}
```

## Examples

See the following files for comprehensive examples:
- `example-usage.tsx` - Multiple integration examples
- `presets.ts` - Preset configurations

## Technical Details

### Dependencies

- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Helper components (OrthographicCamera, RoundedBox)
- `three` - 3D graphics library

### File Structure

```
IsometricComputer/
├── IsometricComputer.tsx    # Main component
├── index.ts                 # Barrel exports
├── types.ts                 # TypeScript definitions
├── presets.ts              # Preset configurations
├── example-usage.tsx       # Usage examples
└── README.md               # Documentation
```

### Animation System

All animations use `useFrame` hook from R3F:
- **Floating**: Sine wave Y-axis movement
- **Rotation**: Gentle X/Y axis rotation
- **Glow Pulse**: Emissive intensity modulation
- **Wiggle**: Subtle Z-axis rotation for mouse

## Customization

### Adding New Floating Object Types

Edit the `FloatingObject` component to add new geometry types:

```tsx
case 'cone':
  return <coneGeometry args={[scale, scale * 2, 16]} />
```

### Changing Colors

Modify the color values in the component materials:

```tsx
<meshStandardMaterial color="#YOUR_COLOR" />
```

### Adjusting Camera Angle

Modify the OrthographicCamera position and rotation:

```tsx
<OrthographicCamera
  zoom={60}
  position={[8, 6, 8]} // Change these values
  rotation={[-Math.PI / 6, Math.PI / 4, 0]}
/>
```

## Contributing

When contributing to this component:
1. Maintain SSR compatibility (no Math.random)
2. Keep materials matte/clay-like (low metalness)
3. Use warm orange/yellow color palette
4. Optimize for performance (memoization)
5. Follow existing animation patterns

## License

Part of the portfolio project. See main project license.

## Credits

Inspired by Pixel Rise design aesthetics and modern agency websites.

## Support

For issues or questions, please refer to the main project documentation or create an issue in the repository.
