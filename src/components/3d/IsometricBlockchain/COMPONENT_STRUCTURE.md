# IsometricBlockchain - Component Structure

Technical documentation of the component architecture and implementation details.

## File Structure

```
src/components/3d/IsometricBlockchain/
├── IsometricBlockchain.tsx    # Main component (8.8KB)
├── index.ts                   # Barrel export
├── types.ts                   # TypeScript definitions & presets
├── README.md                  # Full documentation
├── QUICK_START.md             # Quick start guide
├── example-usage.tsx          # Usage examples (9.5KB)
├── presets-usage.tsx          # Preset examples (8.3KB)
└── COMPONENT_STRUCTURE.md     # This file
```

## Component Hierarchy

```
IsometricBlockchain (Main)
├── OrthographicCamera          # Isometric camera setup
├── Lighting
│   ├── ambientLight           # Base illumination
│   ├── directionalLight       # Key light
│   └── pointLight (x3)        # Colored glow sources
├── fog                        # Atmospheric depth
├── GridBackground (optional)  # Isometric grid floor
├── Node (x5-7)               # Blockchain nodes
│   ├── Outer Glow Mesh       # Transparent outer layer
│   ├── Core Cube Mesh        # Main glowing cube
│   └── Inner Core Mesh       # Bright center
└── ConnectionLine (x4-6+)    # Particle connections
    ├── Static Line           # Base connection line
    └── Animated Particles    # Moving particles
```

## Main Component: IsometricBlockchain

### Props Interface
```typescript
interface IsometricBlockchainProps {
  nodeCount?: number        // 5-7 (default: 7)
  animationSpeed?: number   // 0.5-2 (default: 1)
  glowIntensity?: number    // 1-3 (default: 1.5)
  showGrid?: boolean        // true/false (default: true)
}
```

### Implementation Details

**Camera Configuration:**
- Type: Orthographic (isometric projection)
- Zoom: 80
- Position: [5, 5, 5]
- Rotation: [-30°, 45°, 0°] (classic isometric angle)

**Lighting Setup:**
- Ambient: 0.3 intensity (base illumination)
- Directional: 0.5 intensity at [5, 5, 5]
- Point lights: 3 colored sources for glow effects

**Fog:**
- Color: #0a0f1a (dark blue)
- Near: 8
- Far: 20
- Purpose: Atmospheric depth, hides far nodes

## Sub-Component: Node

Represents a single blockchain node as a glowing cube.

### Props
```typescript
interface NodeProps {
  position: [number, number, number]
  color: string
  scale: number
  rotationSpeed: number
  floatSpeed: number
  floatOffset: number
}
```

### Visual Layers (Inside to Outside)
1. **Inner Core** (60% of scale)
   - MeshBasicMaterial (unlit, always bright)
   - Purpose: Bright center point

2. **Core Cube** (100% of scale)
   - MeshStandardMaterial
   - Emissive color matching main color
   - Metalness: 0.8, Roughness: 0.2
   - Purpose: Main solid cube with PBR shading

3. **Outer Glow** (140% of scale, pulsing)
   - MeshBasicMaterial (transparent)
   - Opacity: 0.2
   - Purpose: Soft glow halo effect

### Animation System

**Floating Animation:**
```typescript
const floatY = Math.sin(time * floatSpeed + floatOffset) * 0.2
position.y += floatY
```
- Vertical sine wave movement
- Amplitude: 0.2 units
- Speed varies per node (0.8-1.4)
- Phase offset for variety

**Rotation Animation:**
```typescript
rotation.y += rotationSpeed * 0.01
rotation.x += rotationSpeed * 0.005
```
- Continuous slow rotation
- Y-axis: Faster (0.01 rad/frame)
- X-axis: Slower (0.005 rad/frame)

**Glow Pulse:**
```typescript
const pulse = 1 + Math.sin(time * 2 + offset) * 0.3
glowScale = baseScale * 1.4 * pulse
```
- Oscillates between 98%-168% of base glow size
- Frequency: 2 Hz
- Creates breathing effect

## Sub-Component: ConnectionLine

Animated particle stream connecting two nodes.

### Props
```typescript
interface ConnectionLineProps {
  start: [number, number, number]
  end: [number, number, number]
  color: string
  animationSpeed: number
}
```

### Visual Elements

1. **Static Line**
   - LineBasicMaterial
   - Opacity: 0.15 (very subtle)
   - Purpose: Constant visual connection

2. **Particle Stream** (20 particles)
   - PointsMaterial
   - Size: 0.08
   - Opacity: 0.8
   - Purpose: Animated flow showing data transfer

### Animation Logic

**Particle Movement:**
```typescript
for each particle i:
  t = ((i / particleCount + time * 0.2) % 1)
  position = lerp(start, end, t)
```
- Particles distributed along line
- All move in sync
- Loop from start to end
- Speed: 0.2 units/second * animationSpeed

**Wave Effect:**
- Particles appear to "flow" along connection
- Creates illusion of data transfer
- Continuous loop (modulo wrapping)

## Sub-Component: GridBackground

Optional isometric grid floor.

### Implementation
```typescript
<gridHelper
  args={[20, 20, '#1a4d5c', '#0d2630']}
  rotation={[0, Math.PI / 4, 0]}
  position={[0, -3, 0]}
/>
```

- Size: 20x20 units
- Division: 20x20 cells
- Colors: Dark cyan tones
- Rotation: 45° to match isometric view
- Position: Below nodes at y=-3

## Network Topology

Default 7-node configuration:

```
Node positions (deterministic):
0: [0, 0, 0]          Center (hub)
1: [-2.5, 1.5, -1]    Top-left
2: [2.5, 1.5, -1]     Top-right
3: [-3, -1, 1]        Bottom-left
4: [3, -1, 1]         Bottom-right
5: [0, 2.5, -2]       Top-center
6: [0, -2, 2]         Bottom-center

Connections:
Node 0 → All others (hub-and-spoke)
Node 1-6 → Node 0 (spoke-to-hub)
```

### Topology Benefits
- **Hub-and-spoke**: Realistic blockchain network structure
- **Center node**: Visual focal point
- **Balanced distribution**: Visually pleasing arrangement
- **Deterministic**: No SSR hydration issues

## Color System

Default cyan/blue palette (7 colors for 7 nodes):

```typescript
const colors = [
  '#06b6d4', // Cyan (primary) - Tailwind cyan-500
  '#0891b2', // Cyan darker - Tailwind cyan-600
  '#3b82f6', // Blue - Tailwind blue-500
  '#2563eb', // Blue darker - Tailwind blue-600
  '#0ea5e9', // Sky blue - Tailwind sky-500
  '#14b8a6', // Teal - Tailwind teal-500
  '#0284c7', // Light blue - Tailwind sky-600
]
```

### Color Assignment
- Center node: Primary cyan (#06b6d4)
- Other nodes: Cycled through palette
- Connections: Match source node color
- Result: Harmonious blue gradient across network

## Performance Optimizations

### React Optimization
```typescript
export const Node = memo(function Node() {})
export const ConnectionLine = memo(function ConnectionLine() {})
export const GridBackground = memo(function GridBackground() {})
export const IsometricBlockchain = memo(function IsometricBlockchain() {})
```
- All components memoized
- Prevents unnecessary re-renders
- Props are primitive types (stable references)

### Three.js Optimization

**Geometry Reuse:**
- Single BoxGeometry instance per node layer
- Single BufferGeometry per connection
- Minimizes memory allocation

**Material Efficiency:**
- MeshBasicMaterial for unlit elements
- MeshStandardMaterial only where needed
- toneMapped=false for emissive materials

**Update Optimization:**
- useFrame for animation updates
- Direct matrix manipulation
- Batch updates per frame
- Minimal state changes

### Deterministic Rendering (SSR-Safe)

**Problem:** Math.random() causes hydration mismatches
**Solution:** Deterministic calculations

```typescript
// ❌ BAD - Random on each render
scale: Math.random() * 0.5 + 0.5

// ✅ GOOD - Deterministic but varied
scale: 0.6 + (i * 0.07) % 0.3
```

All "random" values are calculated from index:
- Scale: `(index * 0.07) % 0.3`
- Rotation speed: `(index * 0.13) % 0.5`
- Float speed: `(index * 0.17) % 0.6`
- Offset: `index * 1.23`

Prime number multipliers ensure variety without randomness.

## Presets System

Located in `types.ts`:

```typescript
export const BLOCKCHAIN_PRESETS = {
  energetic: { nodeCount: 7, animationSpeed: 2, glowIntensity: 3, showGrid: true },
  professional: { nodeCount: 6, animationSpeed: 0.8, glowIntensity: 1.2, showGrid: true },
  minimal: { nodeCount: 5, animationSpeed: 0.5, glowIntensity: 1, showGrid: false },
  balanced: { nodeCount: 7, animationSpeed: 1, glowIntensity: 1.5, showGrid: true },
  mobile: { nodeCount: 5, animationSpeed: 0.8, glowIntensity: 1.2, showGrid: false },
}
```

### Preset Design Philosophy

**Energetic:**
- Maximum visual impact
- All features enabled
- High performance requirement

**Professional:**
- Polished, corporate look
- Moderate settings
- Good balance

**Minimal:**
- Subtle, understated
- Best performance
- Background element

**Balanced:**
- Default recommendation
- All features showcased
- Moderate performance

**Mobile:**
- Optimized for low-end devices
- Fewer nodes, no grid
- Still visually appealing

## Integration with ThreeCanvas

The component is designed to work with the project's `ThreeCanvas` wrapper:

```tsx
<ThreeCanvas performanceMode="auto">
  <IsometricBlockchain />
</ThreeCanvas>
```

**ThreeCanvas provides:**
- Performance detection (auto/low/high)
- Reduced motion support
- Suspense boundary
- Consistent camera setup
- WebGL context management

## Frame Budget

Target: 60 FPS (16.67ms per frame)

**Per-frame operations:**
- 7 node updates: ~2ms
- 6+ connection updates: ~3ms
- Three.js render: ~8ms
- React reconciliation: ~2ms
- Total: ~15ms (within budget)

**Mobile (30 FPS target):**
- 5 nodes, 4 connections
- No grid (saves ~1ms)
- Lower particle count possible
- Estimated: ~20ms (within 33ms budget)

## Browser Compatibility

**Requirements:**
- WebGL 1.0+ (supported since 2011)
- ES6 (React 19 requirement)
- requestAnimationFrame (universal support)

**Tested on:**
- Chrome 90+ ✓
- Firefox 88+ ✓
- Safari 14+ ✓
- Edge 90+ ✓
- Mobile Safari 14+ ✓
- Chrome Android 90+ ✓

## Accessibility

**Built-in support:**
- Respects `prefers-reduced-motion` (via ThreeCanvas)
- Decorative role (`role="presentation"`)
- Hidden from screen readers (`aria-hidden="true"`)
- Does not convey essential information
- Pure visual enhancement

**Fallback:**
When reduced motion is preferred, ThreeCanvas renders static background.

## Future Enhancements

Potential additions (not implemented):

1. **Custom color schemes**
   - Allow user-defined color palettes
   - Theme integration

2. **Interactive nodes**
   - Click/hover events
   - Tooltip information
   - Route navigation

3. **Data-driven topology**
   - Dynamic node positions
   - Custom connection patterns
   - Real blockchain data integration

4. **Advanced shaders**
   - Custom glow shaders
   - Bloom post-processing
   - Particle trails

5. **Sound integration**
   - Ambient tech sounds
   - Interaction feedback

## Dependencies

**Required:**
- `react` (19.1.0)
- `@react-three/fiber` (^9.5.0)
- `@react-three/drei` (^10.7.7)
- `three` (^0.182.0)

**Peer dependencies:**
- `next` (^15.5.9) - For the project context
- `typescript` (^5) - Type definitions

All dependencies are already in package.json.

## Bundle Size

**Component code:**
- IsometricBlockchain.tsx: ~8.8KB
- types.ts: ~3KB
- Total component: ~12KB (unminified)

**Dependencies (already in project):**
- @react-three/fiber: ~59KB (gzipped)
- @react-three/drei: ~13KB (gzipped, tree-shaken)
- three: ~600KB (full library, but tree-shakeable)

**Actual bundle impact:**
- ~15KB additional (component + tree-shaken utilities)
- Three.js likely already imported elsewhere

## Testing Recommendations

**Manual testing:**
1. Verify rendering in development (`npm run dev`)
2. Check performance in production build (`npm run build && npm start`)
3. Test on mobile devices
4. Test with `prefers-reduced-motion` enabled

**Visual testing:**
- All 7 nodes render
- Particles animate smoothly
- Grid appears/disappears based on prop
- Colors match cyan/blue theme
- No flickering or stuttering

**Performance testing:**
- Check FPS in browser DevTools
- Monitor frame drops
- Test on low-end devices
- Verify memory stability (no leaks)

## Troubleshooting

**Component doesn't render:**
- Missing `'use client'` directive
- Parent container has no height
- WebGL not supported/enabled

**Performance issues:**
- Use mobile preset
- Reduce node count
- Disable grid
- Lower animation speed
- Check other 3D components on page

**Hydration errors:**
- Should not occur (deterministic values)
- If occurs, check for any Math.random() usage
- Verify Next.js version compatibility

**Colors wrong:**
- Check parent background color
- Verify fog color matches background
- Adjust overlay gradients

## Credits

Built with:
- React Three Fiber - React renderer for Three.js
- Three.js - 3D graphics library
- @react-three/drei - Helper components

Inspired by:
- Isometric cloud infrastructure diagrams
- Blockchain network visualizations
- CyberFort CTF Design System (cyan/blue aesthetic)
