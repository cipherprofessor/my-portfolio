# TechStack Component - Integration Guide

## Quick Start

The TechStack component is now ready to use! Here's how to integrate it into your portfolio.

## Option 1: Add to Homepage (Recommended)

Add the TechStack section between your hero and testimonials sections:

```tsx
// src/app/page.tsx
import Link from 'next/link'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal, FadeIn } from '@/components/animations'
import { NAV_ITEMS } from '@/lib/constants'
import Testimonials from '@/components/sections/Testimonials/Testimonials'
import TechStack from '@/components/sections/TechStack' // ADD THIS

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      {/* Hero Section */}
      <div className="container-ctf flex min-h-screen flex-col items-center justify-center text-center">
        {/* ... existing hero content ... */}
      </div>

      {/* ADD THIS - TechStack Section */}
      <TechStack />

      {/* Testimonials Section */}
      <Testimonials limit={3} featured={true} />
    </main>
  )
}
```

## Option 2: Create Dedicated Skills Page

Create a new skills page with the TechStack as the main feature:

```tsx
// src/app/skills/page.tsx (if it doesn't exist yet)
import TechStack from '@/components/sections/TechStack'
import Skills from '@/components/sections/Skills' // Your existing skills component

export default function SkillsPage() {
  return (
    <main className="relative min-h-screen bg-dark">
      {/* Header */}
      <div className="container-ctf section-padding text-center">
        <h1 className="font-display text-h1 uppercase mb-4">
          <span className="text-gradient-cyber">My Skills</span>
        </h1>
        <p className="text-fg-muted max-w-2xl mx-auto">
          A comprehensive overview of my technical expertise across the development stack
        </p>
      </div>

      {/* 3D Tech Stack Visualization */}
      <TechStack />

      {/* Detailed Skills List (optional - your existing component) */}
      <Skills />
    </main>
  )
}
```

## Option 3: Add to About Page

Integrate into your About page to showcase technical skills:

```tsx
// src/app/about/page.tsx
import TechStack from '@/components/sections/TechStack'
import About from '@/components/sections/About'

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-dark">
      <About />

      {/* Technical Skills Section */}
      <TechStack />

      {/* Other about sections... */}
    </main>
  )
}
```

## Customization Examples

### Example 1: Change Platform Colors

Edit `/src/data/techStack.ts`:

```typescript
export const techStackData: TechStackData = {
  categories: [
    {
      id: 'frontend',
      label: 'Frontend',
      color: '#your-brand-color', // Change this
      technologies: ['React', 'Next.js', 'TypeScript'],
    },
    // ...
  ],
}
```

### Example 2: Add Your Own Technologies

```typescript
{
  id: 'frontend',
  label: 'Frontend',
  color: '#06b6d4',
  technologies: [
    'React',
    'Next.js',
    'TypeScript',
    'Vue.js',          // Add your tech
    'Svelte',          // Add your tech
    'Angular',         // Add your tech
  ],
}
```

### Example 3: Create New Category

```typescript
{
  id: 'ai-ml',
  label: 'AI/ML',
  color: '#ec4899', // Pink
  description: 'Artificial Intelligence and Machine Learning',
  technologies: [
    'TensorFlow',
    'PyTorch',
    'OpenAI',
    'LangChain',
  ],
}
```

Then add connections in `IsometricTechScene.tsx`:

```typescript
const connections = useMemo(() => {
  return [
    // Existing connections...
    { from: 'frontend', to: 'ai-ml', color: '#ec4899' },
    { from: 'backend', to: 'ai-ml', color: '#ec4899' },
  ]
}, [])
```

### Example 4: Adjust Scene Dimensions

In `TechStack.tsx`, change the canvas height:

```tsx
<div className="w-full h-[500px] md:h-[600px] lg:h-[700px] ...">
  {/* Smaller height for more compact display */}
</div>
```

### Example 5: Disable Auto-Rotation

In `IsometricTechScene.tsx`:

```tsx
<OrbitControls
  enableZoom={true}
  enablePan={false}
  autoRotate={false} // Change to false
  autoRotateSpeed={0.5}
/>
```

## Styling Integration

The component uses your existing design system:

- **Colors**: Matches `globals.scss` CSS custom properties
- **Typography**: Uses `font-display` and `font-body` from your theme
- **Spacing**: Uses `section-padding` and `container-ctf` utility classes
- **Animations**: Integrates with Framer Motion animations from `lib/animation.ts`

## Performance Optimization

If you experience performance issues on mobile:

1. **Reduce canvas DPR**:
```tsx
<Canvas dpr={[1, 1.5]} ... /> // Lower max DPR
```

2. **Simplify geometry**:
```tsx
<boxGeometry args={[2, 1, 2]} /> // Already optimized
<sphereGeometry args={[0.15, 12, 12]} /> // Reduce segments from 16 to 12
```

3. **Limit technology display**:
```tsx
category.technologies.slice(0, 2) // Show only 2 techs on hover instead of 3
```

4. **Disable shadows** (if needed):
```tsx
<Canvas shadows={false} ... />
```

## Mobile Considerations

The component is already mobile-responsive:
- Touch controls for orbit rotation
- Responsive canvas height
- Reduced motion support
- Optimized rendering

For better mobile UX, consider:
- Adding a "tap to explore" instruction on mobile
- Slightly larger platforms on smaller screens
- Simplified connections on mobile

## Testing Checklist

Before deploying, test:

- [ ] Component renders without errors
- [ ] Hover states work correctly
- [ ] Auto-rotation is smooth
- [ ] Connection lines appear between platforms
- [ ] Tech names display on hover
- [ ] Responsive on mobile devices
- [ ] Works with reduced motion preference
- [ ] Performance is acceptable (60fps on desktop, 30fps+ on mobile)
- [ ] Colors match your brand
- [ ] All your technologies are listed

## Troubleshooting

### "Cannot find module '@/data/techStack'"
Make sure `/src/data/techStack.ts` exists. If not, copy the file from this guide.

### Text components not rendering
Install or update `@react-three/drei`:
```bash
npm install @react-three/drei@latest
```

### Performance is slow
1. Check browser console for WebGL errors
2. Reduce platform count or technology display
3. Lower canvas DPR settings
4. Test on different devices

### Platforms don't show colors
Check that colors in `techStack.ts` are valid hex codes (e.g., `#06b6d4`)

## Next Steps

1. Copy one of the integration examples above
2. Customize the technologies in `/src/data/techStack.ts`
3. Adjust colors to match your brand
4. Test on multiple devices
5. Deploy and showcase your awesome 3D tech stack!

## Support

For issues or questions:
1. Check the component README: `/src/components/sections/TechStack/README.md`
2. Review the code comments in the component files
3. Test in a clean browser with no extensions

Enjoy your new isometric tech stack visualization! 🚀
