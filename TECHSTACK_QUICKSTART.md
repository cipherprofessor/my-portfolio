# TechStack Component - Quick Start Guide

## What You Got

A stunning **isometric 3D tech stack visualization** with:
- ✨ Interactive 3D platforms for each tech category
- 🌈 Color-coded categories (Frontend, Backend, Blockchain, Database, DevOps, Tools)
- ⚡ Smooth hover animations and glowing effects
- 🔗 Animated connection lines between related technologies
- 📱 Fully responsive and mobile-friendly
- ♿ Accessibility support (reduced motion)

## 30-Second Setup

### Step 1: Import the Component

Open your desired page file and add:

```tsx
import TechStack from '@/components/sections/TechStack'
```

### Step 2: Add to Your Page

```tsx
export default function YourPage() {
  return (
    <main>
      {/* Your existing content */}

      <TechStack />

      {/* More content */}
    </main>
  )
}
```

### Step 3: Done! 🎉

Run your dev server and see it in action:

```bash
npm run dev
```

Visit http://localhost:3000 and scroll to the TechStack section.

## Files Created

```
✅ src/components/sections/TechStack/
   ├── TechStack.tsx              (Main component)
   ├── IsometricTechScene.tsx     (3D scene logic)
   ├── index.ts                   (Export)
   └── README.md                  (Full documentation)

✅ src/data/
   └── techStack.ts               (Your tech data)

✅ Root directory/
   ├── TECHSTACK_INTEGRATION_EXAMPLE.md
   └── TECHSTACK_QUICKSTART.md (this file)
```

## Customize Your Tech Stack

Edit `/src/data/techStack.ts`:

```typescript
{
  id: 'frontend',
  label: 'Frontend',
  color: '#06b6d4', // Your brand color
  technologies: [
    'React',
    'Next.js',
    'Add Your Tech Here', // ← Customize this
  ],
}
```

## Controls

**Desktop:**
- Left click + drag: Rotate view
- Scroll wheel: Zoom in/out
- Hover platforms: See technologies

**Mobile:**
- Touch + drag: Rotate view
- Pinch: Zoom in/out
- Tap platforms: See technologies

## Quick Tips

1. **Change canvas height** → Edit `h-[600px]` in `TechStack.tsx`
2. **Disable auto-rotation** → Set `autoRotate={false}` in `IsometricTechScene.tsx`
3. **Add more categories** → Add to `categories` array in `techStack.ts`
4. **Change colors** → Update `color` property in each category
5. **Performance boost** → Lower `dpr={[1, 1]}` in `IsometricTechScene.tsx`

## Example: Homepage Integration

```tsx
// src/app/page.tsx
import TechStack from '@/components/sections/TechStack'

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <div className="container-ctf flex min-h-screen ...">
        <h1>Your Name</h1>
        <p>Your bio...</p>
      </div>

      {/* TechStack - Add this */}
      <TechStack />

      {/* Other sections */}
    </main>
  )
}
```

## Current Tech Categories

Your component comes pre-configured with:

1. **Frontend** (Cyan) - React, Next.js, TypeScript, Tailwind CSS
2. **Backend** (Green) - Go, Node.js, Express, Fiber
3. **Blockchain** (Purple) - Solidity, Ethereum, Web3.js
4. **Database** (Blue) - PostgreSQL, MongoDB, Redis
5. **DevOps** (Orange) - Docker, Kubernetes, AWS
6. **Tools** (Violet) - Git, VS Code, Figma

## Troubleshooting

**Component not rendering?**
- Check console for errors
- Verify all imports are correct
- Ensure you're in a client component (add `'use client'` if needed)

**Performance slow?**
- Close other tabs/apps
- Lower `dpr` setting to `[1, 1]`
- Reduce number of technologies displayed

**Want to change colors?**
- Edit `color` in `/src/data/techStack.ts`
- Use hex colors like `#ff00ff`

## Need More Help?

- 📖 Full docs: `/src/components/sections/TechStack/README.md`
- 📝 Examples: `/TECHSTACK_INTEGRATION_EXAMPLE.md`
- 💻 Code: Check the component files for inline comments

## Next Steps

1. ✅ Add to your page
2. ✅ Customize your technologies
3. ✅ Adjust colors to match your brand
4. ✅ Test on mobile
5. ✅ Deploy and show off! 🚀

**Enjoy your awesome 3D tech stack visualization!**
