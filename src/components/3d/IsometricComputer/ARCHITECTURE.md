# IsometricComputer Architecture

Visual guide to understanding the component structure and hierarchy.

## Component Hierarchy

```
IsometricComputer (Root)
│
├── OrthographicCamera
│   ├── zoom: 60
│   ├── position: [8, 6, 8]
│   └── rotation: [-π/6, π/4, 0]
│
├── Lighting System
│   ├── ambientLight (0.4 intensity)
│   ├── directionalLight #1 (white, 0.8)
│   ├── directionalLight #2 (orange, 0.3)
│   ├── pointLight #1 (cyan, screen front)
│   ├── pointLight #2 (cyan, screen back)
│   └── fog (atmosphere)
│
├── Main Group (animated)
│   │
│   ├── Desk
│   │   └── RoundedBox [4 × 0.2 × 3]
│   │       └── color: #FDE4A6
│   │
│   ├── Monitor (position: [0, 1.2, 0])
│   │   ├── Back Casing
│   │   │   └── RoundedBox [2 × 1.5 × 0.2]
│   │   │       └── color: #FF6B35
│   │   │
│   │   ├── Screen Bezel
│   │   │   └── RoundedBox [1.8 × 1.3 × 0.15]
│   │   │       └── color: #FFB84D
│   │   │
│   │   ├── Screen Display (animated glow)
│   │   │   └── Plane [1.6 × 1.1]
│   │   │       ├── color: #7dd3fc
│   │   │       ├── emissive: #7dd3fc
│   │   │       └── emissiveIntensity: 1.5 + sin(t)
│   │   │
│   │   ├── Screen Reflection
│   │   │   └── Plane [0.4 × 0.3]
│   │   │       └── opacity: 0.15
│   │   │
│   │   ├── Monitor Stand
│   │   │   └── RoundedBox [0.3 × 0.4 × 0.25]
│   │   │       └── color: #FDE4A6
│   │   │
│   │   └── Monitor Base
│   │       └── RoundedBox [0.8 × 0.1 × 0.6]
│   │           └── color: #FF6B35
│   │
│   ├── Keyboard (position: [0, -0.5, 0.8])
│   │   ├── Keyboard Base
│   │   │   └── RoundedBox [2.2 × 0.8 × 0.15]
│   │   │       └── color: #FFB84D
│   │   │
│   │   └── Keys (48 individual keys)
│   │       └── RoundedBox [0.12 × 0.12 × 0.06] each
│   │           └── color: #FDE4A6
│   │           └── grid: 4 rows × 12 columns
│   │
│   └── Mouse (position: [1.3, -0.5, 0.5], animated wiggle)
│       ├── Mouse Body
│       │   └── RoundedBox [0.35 × 0.5 × 0.25]
│       │       └── color: #FF6B35
│       │
│       ├── Left Button
│       │   └── RoundedBox [0.15 × 0.2 × 0.24]
│       │       └── color: #FFB84D
│       │
│       ├── Right Button
│       │   └── RoundedBox [0.15 × 0.2 × 0.24]
│       │       └── color: #FFB84D
│       │
│       └── Scroll Wheel
│           └── Cylinder [0.03 × 0.08]
│               └── color: #FDE4A6
│
└── Floating Objects (8-15 objects)
    └── FloatingObject × N (animated float + rotate)
        ├── type: sphere | box | torus
        ├── colors: #FF6B35, #FFB84D, #FDE4A6, #7dd3fc, #fca5a5
        └── distributed in circle around computer
```

## Spatial Layout (Top View)

```
                    N
                    ↑

        FloatingObject    FloatingObject
              ↖               ↗

    FloatingObject         FloatingObject
         ←         Computer         →
              (center: 0,0,0)

    FloatingObject         FloatingObject
              ↙               ↘

        FloatingObject    FloatingObject
```

## Spatial Layout (Isometric View)

```
                   Monitor (tilted back)
                   [========]
                   | Screen |  ← Glowing cyan
                   [========]
                      |_|
                    /  |  \
                   Stand Base

              ┌──────────────┐
              │ ▢▢▢▢▢▢▢▢▢▢▢▢ │
Keyboard →    │ ▢▢▢▢▢▢▢▢▢▢▢▢ │
              │ ▢▢▢▢▢▢▢▢▢▢▢▢ │
              │ ▢▢▢▢▢▢▢▢▢▢▢▢ │
              └──────────────┘

                            ┌─┐
                       Mouse→│▓│
                            └─┘

        ════════════════════════════
               Desk Surface
```

## Animation Flow

```
Time ───────────────────────────────────────────→

Main Group:
  Y-position:  ─────╱╲─────╱╲─────╱╲─────
               Sine wave (±0.1)

Screen Glow:
  Intensity:   ────╱╲─╱╲─╱╲─╱╲─╱╲────
               Fast pulse (1.5 Hz)

Mouse:
  Z-rotation:  ─╱╲╱╲╱╲╱╲╱╲╱╲─
               Wiggle (±0.05 rad)

Floating Objects:
  Position:    ───────╱╲────────╱╲───────
               Each with unique phase offset
  Rotation:    ↻ ↺ ↻ ↺ (continuous)
```

## Data Flow

```
Props
  ↓
IsometricComputer
  ↓
┌─────────────────────────────────────────┐
│  useMemo: Generate floating objects     │
│  - Deterministic positions              │
│  - No Math.random (SSR safe)            │
└─────────────────────────────────────────┘
  ↓
┌─────────────────────────────────────────┐
│  useFrame: Animation loop (60 FPS)      │
│  - Main group floating                  │
│  - Screen glow pulse                    │
│  - Mouse wiggle                         │
│  - Floating objects movement            │
└─────────────────────────────────────────┘
  ↓
Render
  ↓
GPU (Three.js WebGL)
```

## Color Distribution

```
┌─────────────────────────────────────┐
│ Component      │ Color              │
├────────────────┼────────────────────┤
│ Monitor Back   │ #FF6B35 (Orange)   │
│ Mouse Body     │ #FF6B35 (Orange)   │
│ Desk           │ #FDE4A6 (L.Yellow) │
│ Monitor Base   │ #FF6B35 (Orange)   │
├────────────────┼────────────────────┤
│ Keyboard Base  │ #FFB84D (Yellow)   │
│ Screen Bezel   │ #FFB84D (Yellow)   │
│ Mouse Buttons  │ #FFB84D (Yellow)   │
│ Monitor Stand  │ #FDE4A6 (L.Yellow) │
├────────────────┼────────────────────┤
│ Keys           │ #FDE4A6 (L.Yellow) │
│ Scroll Wheel   │ #FDE4A6 (L.Yellow) │
├────────────────┼────────────────────┤
│ Screen Display │ #7dd3fc (Cyan)     │
└─────────────────────────────────────┘

Floating Objects: Mixed (all 5 colors)
```

## Performance Optimization Strategy

```
Component Level:
┌──────────────────────────────────────┐
│ memo() → Prevent unnecessary rerenders│
│ - FloatingObject (memoized)          │
│ - Monitor (memoized)                 │
│ - Keyboard (memoized)                │
│ - Mouse (memoized)                   │
│ - Desk (memoized)                    │
└──────────────────────────────────────┘

Geometry Level:
┌──────────────────────────────────────┐
│ useMemo() → Cache geometry creation  │
│ - Floating object geometries         │
│ - Keyboard keys grid                 │
└──────────────────────────────────────┘

Rendering Level:
┌──────────────────────────────────────┐
│ Three.js Optimizations               │
│ - Shared geometries (RoundedBox)     │
│ - Shared materials (same colors)     │
│ - Frustum culling (auto)             │
│ - Level of detail (manual via props) │
└──────────────────────────────────────┘

Mobile Optimizations:
┌──────────────────────────────────────┐
│ floatingObjectCount: 0-4             │
│ animationSpeed: 0.5                  │
│ screenGlowIntensity: 1.0             │
│ Use COMPUTER_PRESETS.mobile          │
└──────────────────────────────────────┘
```

## Coordinate System

```
        Y (Up)
        ↑
        │
        │
        └─────→ X (Right)
       ╱
      ╱
     ↙ Z (Forward)

Origin (0, 0, 0) = Desk center

Key Positions:
- Desk:     [0, -1.5, 0]
- Monitor:  [0, 1.2, 0]
- Keyboard: [0, -0.5, 0.8]
- Mouse:    [1.3, -0.5, 0.5]
- Camera:   [8, 6, 8]
```

## Material Properties

```
Matte Materials (Clay-like):
┌────────────────────────────┐
│ roughness: 0.7-0.9 (high)  │
│ metalness: 0.05-0.1 (low)  │
│ Result: Soft, non-shiny    │
└────────────────────────────┘

Glowing Screen:
┌────────────────────────────┐
│ roughness: 0.2 (low)       │
│ metalness: 0.3 (medium)    │
│ emissive: #7dd3fc          │
│ emissiveIntensity: 1.5+    │
│ Result: Glowing, bright    │
└────────────────────────────┘
```

## Lighting Strategy

```
3-Point Lighting + Accent:

        Main Light (white, 0.8)
              [5, 8, 5]
                ↓

      ←         ●        →
  Fill Light        Screen Glow
  (orange, 0.3)    (cyan, variable)
  [-3, 4, -3]

        Ambient (0.4)
      (All directions)
```

## File Dependencies

```
IsometricComputer.tsx
  │
  ├─→ react (useRef, useMemo, memo)
  ├─→ @react-three/fiber (useFrame)
  ├─→ @react-three/drei (OrthographicCamera, RoundedBox)
  └─→ three (THREE.Mesh, THREE.Group)

index.ts
  └─→ IsometricComputer.tsx

types.ts
  └─→ (standalone, no deps)

presets.ts
  └─→ types.ts

example-usage.tsx
  ├─→ ThreeCanvas
  └─→ IsometricComputer

presets-usage.tsx
  ├─→ ThreeCanvas
  ├─→ IsometricComputer
  └─→ presets.ts
```

## State Management

```
No Redux/Context needed!

Component-level state:
┌─────────────────────────────────┐
│ useRef → Animation references   │
│ - meshRef (each component)      │
│ - groupRef (main group)         │
└─────────────────────────────────┘

Computed state:
┌─────────────────────────────────┐
│ useMemo → Cached calculations   │
│ - Floating object positions     │
│ - Keyboard key grid              │
│ - Geometries                     │
└─────────────────────────────────┘

Frame-based state:
┌─────────────────────────────────┐
│ useFrame → 60 FPS updates       │
│ - Time-based animations         │
│ - Position updates              │
│ - Rotation updates              │
└─────────────────────────────────┘
```

## Browser Rendering Pipeline

```
React → R3F → Three.js → WebGL → GPU

1. React renders component tree
2. R3F creates Three.js scene
3. Three.js compiles shaders
4. WebGL draws to canvas
5. GPU renders 60 FPS

Optimizations applied at each level!
```

---

This architecture ensures:
- ✅ High performance
- ✅ Smooth 60 FPS animations
- ✅ SSR compatibility
- ✅ Mobile optimization
- ✅ Maintainable code structure
