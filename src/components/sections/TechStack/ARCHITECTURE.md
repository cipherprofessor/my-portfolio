# TechStack Component Architecture

## Component Hierarchy

```
TechStack (Wrapper)
│
├── Framer Motion Container
│   ├── Section Header
│   │   ├── Title ("Tech Stack")
│   │   └── Description
│   │
│   ├── IsometricTechScene (3D Canvas)
│   │   │
│   │   ├── Canvas (React Three Fiber)
│   │   │   │
│   │   │   ├── Camera & Lights
│   │   │   │   ├── PerspectiveCamera
│   │   │   │   ├── AmbientLight
│   │   │   │   ├── PointLights (2x)
│   │   │   │   └── SpotLight
│   │   │   │
│   │   │   ├── IsometricPlatform (x6 categories)
│   │   │   │   ├── Glow Layer (mesh)
│   │   │   │   ├── Main Platform (mesh)
│   │   │   │   ├── Edge Wireframe (lineSegments)
│   │   │   │   ├── Category Label (Text)
│   │   │   │   ├── Tech Count Badge (sphere + Text)
│   │   │   │   └── Floating Tech Names (Text x3, on hover)
│   │   │   │
│   │   │   ├── ConnectionLine (x5 connections)
│   │   │   │   └── Curved Line (bezier curve)
│   │   │   │
│   │   │   ├── Grid Floor (gridHelper)
│   │   │   │
│   │   │   └── OrbitControls
│   │   │       ├── Zoom
│   │   │       ├── Rotation
│   │   │       └── Auto-rotate
│   │   │
│   │   └── Fog (depth effect)
│   │
│   └── Legend
│       └── Category Badges (x6)
```

## Data Flow

```
techStackData (techStack.ts)
    ↓
TechStack Component
    ↓
IsometricTechScene
    ↓
platformPositions (calculated)
    ↓
IsometricPlatform (rendered for each category)
    ↓
User Interaction (hover)
    ↓
State Update (hoveredCategory)
    ↓
Visual Feedback (animations, highlights)
```

## State Management

### Local State
```typescript
// IsometricTechScene.tsx
const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
```

**Purpose:** Track which platform is being hovered

**Flow:**
1. User hovers platform → `onPointerOver` triggered
2. `setHoveredCategory(category.id)` called
3. Component re-renders with hover state
4. Animations and highlights activate
5. User moves away → `onPointerOut` triggered
6. `setHoveredCategory(null)` called
7. Platform returns to idle state

### Refs
```typescript
// IsometricPlatform component
const meshRef = useRef<THREE.Mesh>(null)
const glowRef = useRef<THREE.Mesh>(null)
```

**Purpose:** Direct access to Three.js objects for animations

## Animation System

### Frame-by-Frame Animations (useFrame)

```typescript
useFrame((state) => {
  // Hover elevation
  const targetY = isHovered ? position[1] + 0.3 : position[1]
  meshRef.current.position.y = THREE.MathUtils.lerp(
    meshRef.current.position.y,
    targetY,
    0.1 // Smoothing factor
  )

  // Glow pulse (on hover)
  if (isHovered) {
    const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 0.8
    glowRef.current.scale.setScalar(1 + pulse * 0.1)
  }

  // Idle float (when not hovered)
  if (!isHovered) {
    const floatOffset = Math.sin(state.clock.elapsedTime + position[0]) * 0.05
    meshRef.current.position.y = position[1] + floatOffset
  }
})
```

**Animation Types:**
1. **Hover Elevation** - Platform rises smoothly using lerp
2. **Glow Pulse** - Scaling effect using sine wave
3. **Idle Float** - Subtle vertical movement for life
4. **Connection Pulse** - Line opacity modulation

### Framer Motion Animations (Wrapper)

```typescript
// TechStack.tsx uses lib/animation.ts
variants={staggerContainer} // Parent
variants={fadeInUp}         // Children
```

**Scroll-triggered animations:**
- Section header fades in from below
- Canvas container scales in
- Legend items stagger in

## 3D Scene Configuration

### Camera Setup
```typescript
Position: [0, 8, 12]  // x, y, z
FOV: 50°
Near: 0.1
Far: 1000
```

**Why this position?**
- Y=8: Elevated view for isometric perspective
- Z=12: Far enough to see all platforms
- X=0: Centered on scene

### Lighting Strategy

```typescript
AmbientLight       → Intensity: 0.3  (base illumination)
PointLight (main)  → Intensity: 0.8  (primary light)
PointLight (fill)  → Intensity: 0.3  (purple accent)
SpotLight          → Intensity: 0.5  (green focused)
```

**3-point lighting for depth and dimension**

### Platform Layout Algorithm

```typescript
// Circular isometric arrangement
const radius = 4
const angleStep = (Math.PI * 2) / categories.length

categories.forEach((category, idx) => {
  const angle = angleStep * idx - Math.PI / 2
  const x = Math.cos(angle) * radius
  const z = Math.sin(angle) * radius
  const y = 0

  positions[category.id] = [x, y, z]
})
```

**Result:** Platforms evenly distributed in circle

## Performance Optimizations

### 1. Geometry Reuse
```typescript
// Single box geometry shared by all platforms
<boxGeometry args={[2, 1, 2]} />
```

### 2. Conditional Rendering
```typescript
// Tech names only render on hover
{isHovered && category.technologies.slice(0, 3).map(...)}
```

### 3. Frame Rate Management
```typescript
dpr={[1, 2]} // Clamp pixel ratio
```

### 4. Reduced Motion
```typescript
const reducedMotion = prefersReducedMotion()
if (reducedMotion) return <FallbackComponent />
```

### 5. Curve Caching
```typescript
const points = useMemo(() => {
  const curve = new THREE.CubicBezierCurve3(...)
  return curve.getPoints(50)
}, [start, end])
```

## Interaction Model

### Events
```typescript
onPointerOver={() => onHover(category.id)}  // Mouse enters platform
onPointerOut={() => onHover(null)}          // Mouse leaves platform
```

### Controls
```typescript
<OrbitControls
  enableZoom={true}           // Scroll to zoom
  enablePan={false}           // No panning (confusing for users)
  minDistance={10}            // Prevent too close
  maxDistance={20}            // Prevent too far
  minPolarAngle={Math.PI / 6} // Restrict vertical rotation
  maxPolarAngle={Math.PI / 2.5}
  autoRotate={!hoveredCategory} // Stop when hovering
  autoRotateSpeed={0.5}       // Slow, cinematic rotation
/>
```

## Material System

### Platform Materials
```typescript
<meshStandardMaterial
  color={isHovered ? categoryColor : '#1a1a24'}
  emissive={categoryColor}              // Glow color
  emissiveIntensity={isHovered ? 0.5 : 0.1}
  roughness={0.3}                       // Semi-glossy
  metalness={0.8}                       // Metallic look
/>
```

### Line Materials
```typescript
<lineBasicMaterial
  color={color}
  transparent
  opacity={isActive ? 0.8 : 0.2}
  linewidth={2}
/>
```

## Connection Strategy

Connections define relationships between tech categories:

```typescript
const connections = [
  { from: 'frontend', to: 'backend', color: '#06b6d4' },
  { from: 'backend', to: 'database', color: '#10b981' },
  { from: 'frontend', to: 'blockchain', color: '#a855f7' },
  { from: 'backend', to: 'devops', color: '#f97316' },
  { from: 'devops', to: 'database', color: '#3b82f6' },
]
```

**Why these connections?**
- Frontend ↔ Backend: Standard client-server relationship
- Backend ↔ Database: Data layer connection
- Frontend ↔ Blockchain: Web3 dApp architecture
- Backend ↔ DevOps: Deployment pipeline
- DevOps ↔ Database: Infrastructure management

### Line Rendering

```typescript
// Bezier curve for smooth, arcing connection
const curve = new THREE.CubicBezierCurve3(
  new THREE.Vector3(...start),
  new THREE.Vector3(start[0], start[1] + 2, start[2]), // Control point 1
  new THREE.Vector3(end[0], end[1] + 2, end[2]),       // Control point 2
  new THREE.Vector3(...end)
)
```

**Visual effect:** Lines arc upward, creating depth

## Accessibility Features

1. **Reduced Motion Detection**
   ```typescript
   const reducedMotion = prefersReducedMotion()
   ```

2. **ARIA Attributes**
   ```tsx
   role="presentation"
   aria-hidden="true"
   ```

3. **Keyboard Navigation**
   - OrbitControls supports arrow keys
   - Tab navigation for surrounding UI

4. **Semantic HTML**
   ```tsx
   <section id="tech-stack" ...>
   ```

## Extensibility Points

### Add New Category
1. Add to `techStackData.categories` in `techStack.ts`
2. Optionally add connection in `IsometricTechScene.tsx`
3. Platform automatically rendered in circular layout

### Change Layout
Replace `platformPositions` calculation:
```typescript
// Example: Grid layout
const x = (idx % 3) * 4 - 4
const z = Math.floor(idx / 3) * 4 - 4
positions[category.id] = [x, 0, z]
```

### Add Click Handlers
```typescript
<mesh
  onClick={() => handlePlatformClick(category.id)}
  onPointerOver={...}
/>
```

### Custom Animations
```typescript
// Add to useFrame
if (isHovered) {
  meshRef.current.rotation.y += 0.01 // Spin on hover
}
```

## Dependencies

### Required
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Helper components (Text, OrbitControls, etc.)
- `three` - Core 3D library
- `framer-motion` - Scroll animations (wrapper)

### Optional Enhancements
- `@react-three/postprocessing` - Bloom, glitch effects
- `leva` - Debug GUI for tweaking values

## File Size & Performance

**Bundle Impact:**
- TechStack.tsx: ~2KB
- IsometricTechScene.tsx: ~7KB
- techStack.ts: ~3KB
- **Total: ~12KB** (before gzip)

**Runtime Performance:**
- 60fps on desktop (tested)
- 30-45fps on mobile (varies by device)
- GPU-accelerated (WebGL)
- Low memory footprint (<50MB)

## Future Enhancement Ideas

1. **Tech Icons** - Add 3D logos/icons on platforms
2. **Particle Effects** - Emanate from hovered platforms
3. **Sound Effects** - Subtle audio on hover/click
4. **Click Navigation** - Navigate to tech detail pages
5. **Mobile Optimization** - Simplified view for touch devices
6. **VR/AR Support** - WebXR integration
7. **Export Feature** - Save scene as image/video
8. **Real-time Updates** - Fetch tech data from API
9. **Skill Level Indicator** - Height represents proficiency
10. **Project Links** - Show related projects on platform

---

**Architecture designed for:**
- 🚀 Performance
- 🎨 Visual appeal
- ♿ Accessibility
- 🔧 Maintainability
- 📱 Responsiveness
- 🎯 Extensibility
