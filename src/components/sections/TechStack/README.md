# TechStack Component

An impressive isometric 3D visualization of your technology stack, built with React Three Fiber and Three.js.

## Features

### Visual Design
- **Isometric Platforms**: Each tech category displayed on a 3D platform with depth and perspective
- **Color-Coded Categories**: Frontend (Cyan), Backend (Green), Blockchain (Purple), Database (Blue), DevOps (Orange), Tools (Violet)
- **Glowing Effects**: Platforms emit category-colored glow that intensifies on hover
- **Professional Aesthetic**: Clean, modern design with cyberpunk/tech influences

### Interactivity
- **Hover Effects**: Platforms elevate and glow when hovered
- **Technology Display**: First 3 technologies appear floating above platform on hover
- **Connection Lines**: Animated glowing lines connect related platforms
- **Auto-Rotation**: Scene automatically rotates when not interacting
- **Orbit Controls**: Users can zoom, rotate, and explore the 3D scene

### Animations
- **Idle Float**: Platforms gently float up and down when not hovered
- **Pulse Effect**: Glow pulses on hover for dynamic visual feedback
- **Smooth Transitions**: All movements use lerping for smooth, professional animations
- **Connection Pulse**: Lines between platforms pulse when categories are hovered

### Performance
- **Optimized Rendering**: Uses React Three Fiber for efficient 3D rendering
- **Reduced Motion Support**: Respects user's `prefers-reduced-motion` preference
- **Responsive Canvas**: Adapts to different screen sizes
- **Smart DPR**: Pixel ratio clamped to [1, 2] for performance

## Usage

### Basic Implementation

```tsx
import TechStack from '@/components/sections/TechStack'

export default function Page() {
  return (
    <main>
      <TechStack />
    </main>
  )
}
```

### Integration Example

Add to your homepage or skills page:

```tsx
// In src/app/page.tsx or src/app/skills/page.tsx
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import TechStack from '@/components/sections/TechStack'
import Projects from '@/components/sections/Projects'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <TechStack />
      <Projects />
    </main>
  )
}
```

## Data Structure

Tech stack data is stored in `/src/data/techStack.ts`:

```typescript
export const techStackData: TechStackData = {
  categories: [
    {
      id: 'frontend',
      label: 'Frontend',
      color: '#06b6d4',
      description: 'User interface and experience development',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    // ... more categories
  ],
}
```

### Customizing Technologies

Edit `/src/data/techStack.ts` to add/remove technologies:

```typescript
{
  id: 'frontend',
  label: 'Frontend',
  color: '#06b6d4',
  technologies: [
    'React',
    'Next.js',
    'TypeScript',
    'Your New Tech Here', // Add your tech
  ],
}
```

### Customizing Colors

Each category has a color property. Update colors to match your brand:

```typescript
{
  id: 'backend',
  label: 'Backend',
  color: '#your-color-hex', // Change this
  technologies: [...],
}
```

### Adding New Categories

1. Add to `techStackData.categories` array in `/src/data/techStack.ts`
2. Optionally add connection in `IsometricTechScene.tsx`:

```typescript
const connections = useMemo(() => {
  return [
    // Existing connections...
    { from: 'your-category', to: 'another-category', color: '#hex-color' },
  ]
}, [])
```

## Customization

### Platform Layout

Platform positions are calculated in a circular isometric layout. To change the layout, modify the `platformPositions` calculation in `IsometricTechScene.tsx`:

```typescript
// Current: Circular layout
const angle = angleStep * idx - Math.PI / 2
const x = Math.cos(angle) * radius
const z = Math.sin(angle) * radius

// Example: Grid layout
const x = (idx % 3) * 4 - 4
const z = Math.floor(idx / 3) * 4 - 4
```

### Platform Appearance

Modify platform dimensions and style in `IsometricPlatform` component:

```typescript
<boxGeometry args={[2, 1, 2]} /> // [width, height, depth]
```

### Animation Speed

Adjust animation speeds:

```typescript
// Hover animation speed
meshRef.current.position.y = THREE.MathUtils.lerp(
  meshRef.current.position.y,
  targetY,
  0.1 // Lower = slower, higher = faster
)

// Auto-rotation speed
<OrbitControls
  autoRotateSpeed={0.5} // Adjust rotation speed
/>
```

### Camera Position

Change the default camera angle:

```typescript
<PerspectiveCamera
  makeDefault
  position={[0, 8, 12]} // [x, y, z] - adjust for different angle
  fov={50} // Field of view
/>
```

## Accessibility

- **Reduced Motion**: Renders static fallback when user prefers reduced motion
- **Keyboard Navigation**: Orbit controls support keyboard navigation
- **ARIA Labels**: Section properly labeled for screen readers
- **Focus Management**: Interactive elements support keyboard focus

## Browser Compatibility

- Modern browsers with WebGL support (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Graceful degradation for older browsers
- Mobile support with touch controls

## Performance Tips

1. **Limit Technology Count**: Display only 3 technologies on hover to reduce text rendering
2. **Optimize Connections**: Only render connections between closely related categories
3. **Use Fog**: Fog helps hide rendering at distance and improves performance
4. **Adjust Particle Count**: If adding particles, keep count reasonable (< 1000 on mobile)

## File Structure

```
src/components/sections/TechStack/
├── TechStack.tsx              # Main wrapper component with Framer Motion
├── IsometricTechScene.tsx     # Three.js 3D scene
├── index.ts                   # Barrel export
└── README.md                  # This file

src/data/
└── techStack.ts               # Tech stack data and types
```

## Dependencies

Required packages (already installed):
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Useful helpers for R3F
- `three` - 3D library
- `framer-motion` - Section animations

## Troubleshooting

### Platform positions are off
- Check that all category IDs in `connections` array exist in `techStackData.categories`
- Verify the `radius` calculation in `platformPositions`

### Text not rendering
- Ensure `@react-three/drei` is installed
- Text component uses default font, no custom fonts needed

### Performance issues
- Reduce `technologies` array length (display fewer items)
- Lower `autoRotateSpeed` or disable auto-rotation
- Reduce canvas `dpr` to `[1, 1]`

### Scene is too dark/bright
- Adjust light intensities in `IsometricTechScene.tsx`
- Modify `emissiveIntensity` on platform materials

## Future Enhancements

Potential additions:
- Click to navigate to specific tech detail pages
- Particle effects emanating from platforms
- Sound effects on hover/click
- VR/AR support with WebXR
- Export scene as image/video
- Mobile-specific simplified view
- Tech icon integration (using react-icons or custom SVGs)

## Credits

Design inspired by isometric tech diagrams and cyberpunk aesthetics.
Built with React Three Fiber, Three.js, and Framer Motion.
