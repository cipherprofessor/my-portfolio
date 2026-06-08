# IsometricBlockchain Component

An isometric 3D blockchain network visualization built with React Three Fiber and Three.js.

## Features

- **Isometric camera angle** - Professional orthographic view, not perspective
- **Glowing blockchain nodes** - 5-7 animated cubes representing network nodes
- **Particle connections** - Animated glowing particles flowing between nodes
- **Floating animations** - Subtle bobbing motion for organic feel
- **Rotation effects** - Gentle rotation on nodes for visual interest
- **Cyan/blue glow effects** - Professional color scheme with multiple light sources
- **Optional grid background** - Isometric grid floor for depth
- **SSR-safe** - Uses deterministic values, no hydration errors
- **Performance optimized** - Memoized components, efficient animations

## Usage

### Basic Implementation

```tsx
import ThreeCanvas from '@/components/3d/ThreeCanvas'
import IsometricBlockchain from '@/components/3d/IsometricBlockchain'

export default function HeroSection() {
  return (
    <div className="relative h-screen">
      {/* Background 3D Scene */}
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          <IsometricBlockchain />
        </ThreeCanvas>
      </div>

      {/* Your hero content */}
      <div className="relative z-10">
        <h1>Your Hero Title</h1>
      </div>
    </div>
  )
}
```

### With Custom Props

```tsx
<IsometricBlockchain
  nodeCount={7}          // Number of nodes (5-7 recommended)
  animationSpeed={1.5}   // Speed multiplier for animations
  glowIntensity={2}      // Intensity of glow effects
  showGrid={true}        // Show isometric grid background
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `nodeCount` | `number` | `7` | Number of blockchain nodes (5-7 recommended) |
| `animationSpeed` | `number` | `1` | Speed multiplier for particle animations |
| `glowIntensity` | `number` | `1.5` | Intensity of point lights and glow effects |
| `showGrid` | `boolean` | `true` | Show/hide the isometric grid background |

## Architecture

### Components

1. **IsometricBlockchain** (Main)
   - Sets up isometric camera
   - Manages nodes and connections
   - Configures lighting and fog

2. **Node**
   - Individual blockchain node (cube)
   - Floating and rotation animations
   - Triple-layer glow effect (outer glow, core, inner bright)

3. **ConnectionLine**
   - Particle stream between nodes
   - Animated particles flowing along line
   - Static connection line for depth

4. **GridBackground**
   - Optional isometric grid floor
   - Rotated 45° for isometric view

### Color Scheme

Uses professional cyan/blue tones:
- `#06b6d4` - Primary cyan
- `#0891b2` - Darker cyan
- `#3b82f6` - Blue
- `#2563eb` - Darker blue
- `#0ea5e9` - Sky blue
- `#14b8a6` - Teal
- `#0284c7` - Light blue

### Camera Setup

```typescript
<OrthographicCamera
  makeDefault
  zoom={80}
  position={[5, 5, 5]}
  rotation={[-Math.PI / 6, Math.PI / 4, 0]}
/>
```

- **Orthographic** projection for true isometric view
- **45° rotation** for classic isometric angle
- **Elevated position** to see the network from above

### Node Network Topology

The center node (index 0) connects to all other nodes, creating a hub-and-spoke topology:

```
    5 (top)
    |
2 - 0 - 1
    |
3 - 6 - 4
```

## Performance Considerations

### Optimizations
- All components are memoized with `React.memo`
- Deterministic positioning (no `Math.random()` for SSR safety)
- Efficient `useFrame` updates
- BufferGeometry reuse
- Single geometry instances per node type

### Frame Budget
- ~60 FPS on modern devices
- ~30-45 FPS on mobile devices
- Respects `prefersReducedMotion` via `ThreeCanvas`

## Styling Integration

### Background Positioning

```tsx
{/* Full-screen background */}
<div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 to-blue-950">
  <ThreeCanvas>
    <IsometricBlockchain />
  </ThreeCanvas>
</div>
```

### With Overlay Gradient

```tsx
{/* Add gradient overlay for better text contrast */}
<div className="relative h-screen">
  <div className="absolute inset-0 -z-10">
    <ThreeCanvas>
      <IsometricBlockchain />
    </ThreeCanvas>
  </div>
  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/80 -z-5" />

  {/* Content */}
</div>
```

## Customization Examples

### High-Energy Version
```tsx
<IsometricBlockchain
  nodeCount={7}
  animationSpeed={2}
  glowIntensity={3}
  showGrid={true}
/>
```

### Minimal/Subtle Version
```tsx
<IsometricBlockchain
  nodeCount={5}
  animationSpeed={0.5}
  glowIntensity={1}
  showGrid={false}
/>
```

### Corporate/Professional
```tsx
<IsometricBlockchain
  nodeCount={6}
  animationSpeed={0.8}
  glowIntensity={1.2}
  showGrid={true}
/>
```

## Accessibility

- Wrapped in `ThreeCanvas` which respects `prefers-reduced-motion`
- Uses `role="presentation"` and `aria-hidden="true"` (set by `ThreeCanvas`)
- Decorative only - does not convey essential information

## Browser Support

- **Modern browsers**: Full support (Chrome, Firefox, Safari, Edge)
- **WebGL required**: Fallback handled by `ThreeCanvas`
- **Mobile**: Optimized performance settings in `ThreeCanvas`

## Dependencies

- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Helper components (OrthographicCamera)
- `three` - 3D graphics library

All dependencies are already included in the project.
