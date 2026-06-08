# 3D & Animation Implementation Plan
## Portfolio Website - Three.js & Advanced Animation System

**Version:** 1.0
**Date:** January 4, 2026
**Status:** Planning Phase
**Tech Stack:** Next.js 15.5.2 + React 19 + Framer Motion + Three.js

---

## Table of Contents

1. [Package Requirements](#1-package-requirements)
2. [Three.js Setup & Architecture](#2-threejs-setup--architecture)
3. [Lenis Smooth Scrolling](#3-lenis-smooth-scrolling)
4. [Framer Motion Enhancements](#4-framer-motion-enhancements)
5. [Animation Performance](#5-animation-performance)
6. [Unique 3D Features](#6-unique-3d-features)
7. [Component Structure](#7-component-structure)
8. [Integration Roadmap](#8-integration-roadmap)

---

## 1. Package Requirements

### Core Dependencies to Install

```bash
# Three.js ecosystem
npm install three@^0.170.0
npm install @react-three/fiber@^8.17.10
npm install @react-three/drei@^9.117.3
npm install @react-three/postprocessing@^2.16.3
npm install three-stdlib@^2.34.0

# Smooth scrolling
npm install @studio-freight/lenis@^1.0.45
npm install @studio-freight/react-lenis@^1.0.6

# Performance & utilities
npm install @react-three/rapier@^1.4.0  # Physics (optional for advanced interactions)
npm install tunnel-rat@^0.1.2  # Portal management for Three.js in Next.js
npm install zustand@^5.0.2  # Lightweight state management for 3D state

# Additional animation utilities
npm install react-intersection-observer@^9.13.1  # Scroll detection
npm install react-use@^17.5.2  # Hooks for scroll/viewport detection
```

### Updated package.json

```json
{
  "dependencies": {
    "@radix-ui/react-slot": "^1.2.3",
    "@react-three/drei": "^9.117.3",
    "@react-three/fiber": "^8.17.10",
    "@react-three/postprocessing": "^2.16.3",
    "@studio-freight/lenis": "^1.0.45",
    "@studio-freight/react-lenis": "^1.0.6",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "framer-motion": "^12.23.12",
    "lucide-react": "^0.542.0",
    "next": "15.5.2",
    "next-themes": "^0.4.6",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-intersection-observer": "^9.13.1",
    "react-use": "^17.5.2",
    "sass": "^1.92.1",
    "tailwind-merge": "^3.3.1",
    "tailwind-variants": "^3.1.0",
    "tailwindcss-animate": "^1.0.7",
    "three": "^0.170.0",
    "three-stdlib": "^2.34.0",
    "tunnel-rat": "^0.1.2",
    "zustand": "^5.0.2"
  }
}
```

---

## 2. Three.js Setup & Architecture

### 2.1 Canvas Provider Setup

**File:** `/src/components/3d/ThreeCanvas/ThreeCanvas.tsx`

```typescript
'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { ACESFilmicToneMapping, SRGBColorSpace } from 'three'

interface ThreeCanvasProps {
  children: React.ReactNode
  camera?: {
    position?: [number, number, number]
    fov?: number
  }
  className?: string
  dpr?: [number, number]
}

export default function ThreeCanvas({
  children,
  camera = { position: [0, 0, 5], fov: 75 },
  className = '',
  dpr = [1, 2]
}: ThreeCanvasProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={camera}
        dpr={dpr} // Pixel ratio for retina displays
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: ACESFilmicToneMapping,
          outputColorSpace: SRGBColorSpace,
        }}
        shadows // Enable shadows
        frameloop="demand" // Only render when needed (performance)
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  )
}
```

### 2.2 Matrix-Style Particle Background

**File:** `/src/components/3d/MatrixParticles/MatrixParticles.tsx`

```typescript
'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useTheme } from 'next-themes'

interface MatrixParticlesProps {
  count?: number
  spread?: number
  speed?: number
  colorScheme?: 'cyber' | 'hacker' | 'web3'
}

export default function MatrixParticles({
  count = 2000,
  spread = 50,
  speed = 0.3,
  colorScheme = 'cyber'
}: MatrixParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const { theme } = useTheme()
  const { viewport } = useThree()

  // Color schemes based on design system
  const colorSchemes = {
    cyber: {
      primary: new THREE.Color('#00ff41'), // Matrix green
      secondary: new THREE.Color('#01E6DD'), // Cyan
      tertiary: new THREE.Color('#FE8FEB'), // Pink
    },
    hacker: {
      primary: new THREE.Color('#00ff41'), // Matrix green
      secondary: new THREE.Color('#22c55e'), // Emerald
      tertiary: new THREE.Color('#10b981'), // Green
    },
    web3: {
      primary: new THREE.Color('#3b82f6'), // Ethereum blue
      secondary: new THREE.Color('#f59e0b'), // Bitcoin orange
      tertiary: new THREE.Color('#8b5cf6'), // Polygon purple
    }
  }

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const velocities = new Float32Array(count)

    const scheme = colorSchemes[colorScheme]

    for (let i = 0; i < count; i++) {
      // Random position within spread
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread

      // Random velocity for falling effect
      velocities[i] = Math.random() * 0.5 + 0.2

      // Color mixing
      const colorChoice = Math.random()
      let color: THREE.Color

      if (colorChoice < 0.6) {
        color = scheme.primary
      } else if (colorChoice < 0.85) {
        color = scheme.secondary
      } else {
        color = scheme.tertiary
      }

      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    return { positions, colors, velocities }
  }, [count, spread, colorScheme])

  // Animate particles - matrix rain effect
  useFrame((state, delta) => {
    if (!pointsRef.current) return

    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      // Fall down (matrix rain)
      positions[i * 3 + 1] -= particles.velocities[i] * speed * delta * 60

      // Reset to top when particle falls below view
      if (positions[i * 3 + 1] < -spread / 2) {
        positions[i * 3 + 1] = spread / 2
        positions[i * 3] = (Math.random() - 0.5) * spread
        positions[i * 3 + 2] = (Math.random() - 0.5) * spread
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true

    // Slow rotation
    pointsRef.current.rotation.y += delta * 0.05
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
```

### 2.3 3D Floating Tech Stack Logos

**File:** `/src/components/3d/FloatingLogos/FloatingLogos.tsx`

```typescript
'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text3D, Center } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingLogoProps {
  text: string
  position: [number, number, number]
  color: string
  rotationSpeed?: number
}

export function FloatingLogo({
  text,
  position,
  color,
  rotationSpeed = 0.3
}: FloatingLogoProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return

    // Rotate on Y axis
    meshRef.current.rotation.y += 0.01 * rotationSpeed

    // Gentle bob effect
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2
  })

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
    >
      <Center position={position}>
        <Text3D
          ref={meshRef}
          font="/fonts/Inter_Bold.json" // Need to convert font to typeface.json
          size={0.5}
          height={0.2}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          {text}
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </Text3D>
      </Center>
    </Float>
  )
}

export default function FloatingLogos() {
  const techStack = [
    { name: 'React', position: [-3, 2, -2], color: '#61dafb' },
    { name: 'Next.js', position: [3, 1, -3], color: '#ffffff' },
    { name: 'Web3', position: [0, 3, -1], color: '#00ff41' },
    { name: 'Three.js', position: [-2, -1, -2], color: '#049ef4' },
    { name: 'Solidity', position: [2, -2, -3], color: '#8b5cf6' },
  ]

  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} color="#00ff41" intensity={0.5} />

      {techStack.map((tech, i) => (
        <FloatingLogo
          key={i}
          text={tech.name}
          position={tech.position as [number, number, number]}
          color={tech.color}
        />
      ))}
    </group>
  )
}
```

### 2.4 Interactive 3D Project Showcase

**File:** `/src/components/3d/ProjectShowcase/ProjectShowcase.tsx`

```typescript
'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Html } from '@react-three/drei'
import * as THREE from 'three'

interface Project3DCardProps {
  project: {
    title: string
    description: string
    image: string
    link: string
  }
  position: [number, number, number]
  onHover?: (hovered: boolean) => void
}

export function Project3DCard({ project, position, onHover }: Project3DCardProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!meshRef.current) return

    // Smooth scale animation on hover
    const targetScale = hovered ? 1.1 : 1
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    )

    // Gentle rotation
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
  })

  return (
    <group position={position}>
      <RoundedBox
        ref={meshRef}
        args={[2, 2.5, 0.2]}
        radius={0.05}
        smoothness={4}
        onPointerOver={() => {
          setHovered(true)
          onHover?.(true)
        }}
        onPointerOut={() => {
          setHovered(false)
          onHover?.(false)
        }}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={hovered ? '#00ff41' : '#1a1a24'}
          metalness={0.5}
          roughness={0.5}
          emissive={hovered ? '#00ff41' : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </RoundedBox>

      {/* HTML overlay for project info */}
      {hovered && (
        <Html
          position={[0, 0, 0.2]}
          center
          distanceFactor={10}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div className="bg-black/90 backdrop-blur-sm p-4 rounded-lg border border-[#00ff41]/30 max-w-xs">
            <h3 className="text-[#00ff41] font-bold mb-2">{project.title}</h3>
            <p className="text-gray-300 text-sm">{project.description}</p>
          </div>
        </Html>
      )}
    </group>
  )
}
```

### 2.5 Performance Optimization Strategy

**File:** `/src/components/3d/OptimizedScene/OptimizedScene.tsx`

```typescript
'use client'

import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { useControls } from 'leva' // Dev tool for debugging

interface OptimizedSceneProps {
  children: React.ReactNode
  onPerformanceChange?: (fps: number) => void
}

export default function OptimizedScene({
  children,
  onPerformanceChange
}: OptimizedSceneProps) {
  const { gl, scene, camera } = useThree()

  useEffect(() => {
    // GPU Acceleration
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Frustum culling (automatic in Three.js but ensure it's enabled)
    camera.updateProjectionMatrix()

    // Dispose of unused resources
    return () => {
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          if (object.material instanceof THREE.Material) {
            object.material.dispose()
          }
        }
      })
    }
  }, [gl, scene, camera])

  return (
    <PerformanceMonitor
      onIncline={() => console.log('Performance improved')}
      onDecline={() => {
        console.log('Performance degraded - reducing quality')
        // Automatically reduce particle count or effects
      }}
      onChange={({ factor }) => onPerformanceChange?.(factor * 60)}
    >
      {children}
    </PerformanceMonitor>
  )
}
```

**Performance Features:**
- **Adaptive Performance**: Monitors FPS and reduces quality if needed
- **GPU Acceleration**: Uses `transform` and `opacity` only
- **Frustum Culling**: Only render objects in view
- **Instance Meshes**: For repeated geometry (particles)
- **Texture Compression**: Use compressed texture formats
- **LOD (Level of Detail)**: Reduce quality for distant objects

---

## 3. Lenis Smooth Scrolling

### 3.1 Lenis Provider Setup

**File:** `/src/components/providers/LenisProvider.tsx`

```typescript
'use client'

import { ReactNode, useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import { usePathname } from 'next/navigation'

interface LenisProviderProps {
  children: ReactNode
}

export default function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false, // Disable on touch devices for native feel
      touchMultiplier: 2,
      infinite: false,
    })

    lenisRef.current = lenis

    // RAF loop for smooth scrolling
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  // Reset scroll on route change
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  return <>{children}</>
}
```

**Update:** `/src/app/layout.tsx`

```typescript
import LenisProvider from '@/components/providers/LenisProvider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          themes={['light', 'dark']}
        >
          <LenisProvider>
            <div id="root">
              {children}
            </div>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### 3.2 Scroll-Triggered Animations with Lenis

**File:** `/src/hooks/useLenisScroll.ts`

```typescript
'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

interface ScrollCallbackData {
  scroll: number
  limit: number
  velocity: number
  direction: 1 | -1
  progress: number
}

export function useLenisScroll(callback: (data: ScrollCallbackData) => void) {
  useEffect(() => {
    const lenis = new Lenis()

    lenis.on('scroll', callback)

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [callback])
}

// Smooth scroll to element
export function useLenisScrollTo() {
  return (target: string | number, options?: { offset?: number; duration?: number }) => {
    const lenis = new Lenis()
    lenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.2,
    })
  }
}
```

### 3.3 Parallax Effect with Lenis

**File:** `/src/components/animations/ParallaxSection.tsx`

```typescript
'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLenisScroll } from '@/hooks/useLenisScroll'

interface ParallaxSectionProps {
  children: React.ReactNode
  speed?: number // -1 to 1 (negative = slower, positive = faster)
  className?: string
}

export default function ParallaxSection({
  children,
  speed = -0.5,
  className = ''
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offsetY, setOffsetY] = useState(0)

  useLenisScroll(({ scroll }) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const elementTop = rect.top + scroll
    const offset = (scroll - elementTop) * speed

    setOffsetY(offset)
  })

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y: offsetY }}
    >
      {children}
    </motion.div>
  )
}
```

### 3.4 Disable Scroll for Modals

**File:** `/src/hooks/useLenisLock.ts`

```typescript
'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

export function useLenisLock(isLocked: boolean) {
  useEffect(() => {
    const lenis = new Lenis()

    if (isLocked) {
      lenis.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis.start()
      document.body.style.overflow = ''
    }

    return () => {
      lenis.start()
      document.body.style.overflow = ''
    }
  }, [isLocked])
}
```

**Usage in Modal:**

```typescript
'use client'

import { useLenisLock } from '@/hooks/useLenisLock'

export default function Modal({ isOpen, children }: { isOpen: boolean; children: React.ReactNode }) {
  useLenisLock(isOpen) // Locks scroll when modal is open

  if (!isOpen) return null

  return (
    <div className="modal">
      {children}
    </div>
  )
}
```

---

## 4. Framer Motion Enhancements

### 4.1 Page Transitions (Next.js App Router)

**File:** `/src/components/animations/PageTransition.tsx`

```typescript
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: {
      duration: 0.3,
    },
  },
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

### 4.2 Scroll Reveal Animations

**File:** `/src/components/animations/ScrollReveal.tsx`

```typescript
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  once?: boolean
  className?: string
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-100px' })

  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...directions[direction],
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              x: 0,
              y: 0,
            }
          : {}
      }
      transition={{
        duration,
        delay,
        ease: [0.6, -0.05, 0.01, 0.99],
      }}
    >
      {children}
    </motion.div>
  )
}
```

### 4.3 Advanced Micro-Interactions

**File:** `/src/lib/animationVariants.ts`

```typescript
import { Variants } from 'framer-motion'

// Button hover with magnetic effect
export const magneticButton: Variants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10,
    },
  },
  tap: { scale: 0.95 },
}

// Card hover with 3D tilt
export const cardTilt: Variants = {
  initial: {
    rotateX: 0,
    rotateY: 0,
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
    },
  },
}

// Text reveal with character stagger
export const textRevealStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
}

export const charReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
}

// Loading shimmer
export const shimmer: Variants = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    },
  },
}

// Cyber glitch effect
export const glitchEffect: Variants = {
  animate: {
    x: [0, -2, 2, -2, 2, 0],
    textShadow: [
      '0 0 0 transparent',
      '2px 2px 0 #00ff41',
      '-2px -2px 0 #01E6DD',
      '2px -2px 0 #FE8FEB',
      '0 0 0 transparent',
    ],
    transition: {
      duration: 0.3,
      repeat: Infinity,
      repeatDelay: 5,
    },
  },
}

// Floating animation (for badges, icons)
export const floatingBadge: Variants = {
  animate: {
    y: [0, -10, 0],
    rotate: [0, 5, 0, -5, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}
```

### 4.4 Gesture-Based Interactions

**File:** `/src/components/animations/DraggableCard.tsx`

```typescript
'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { ReactNode } from 'react'

interface DraggableCardProps {
  children: ReactNode
  className?: string
}

export default function DraggableCard({ children, className = '' }: DraggableCardProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // 3D rotation based on drag
  const rotateX = useTransform(y, [-100, 100], [10, -10])
  const rotateY = useTransform(x, [-100, 100], [-10, 10])

  return (
    <motion.div
      className={className}
      drag
      dragElastic={0.1}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      style={{
        x,
        y,
        rotateX,
        rotateY,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  )
}
```

### 4.5 Loading Screen Animation

**File:** `/src/components/animations/LoadingScreen.tsx`

```typescript
'use client'

import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        {/* Spinner */}
        <motion.div
          className="w-16 h-16 border-4 border-gray-800 border-t-[#00ff41] rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Glowing text */}
        <motion.p
          className="mt-6 text-[#00ff41] font-mono text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Loading...
        </motion.p>
      </div>
    </motion.div>
  )
}
```

---

## 5. Animation Performance

### 5.1 GPU Acceleration

**Key Principles:**
- Only animate `transform` and `opacity` properties
- Use `will-change` sparingly and clean up
- Prefer `transform: translate3d()` over `top/left`

**File:** `/src/styles/performance.scss`

```scss
// GPU acceleration for animations
.gpu-accelerate {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

// Only use will-change when animating
.will-animate {
  will-change: transform, opacity;
}

// Clean up will-change after animation
.animation-complete {
  will-change: auto;
}

// Optimize repaints
.no-repaint {
  contain: layout style paint;
}
```

### 5.2 Animation Cleanup Hook

**File:** `/src/hooks/useAnimationCleanup.ts`

```typescript
'use client'

import { useEffect, useRef } from 'react'

export function useAnimationCleanup(isAnimating: boolean) {
  const elementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!elementRef.current) return

    if (isAnimating) {
      elementRef.current.style.willChange = 'transform, opacity'
    } else {
      // Clean up will-change after animation completes
      const timeout = setTimeout(() => {
        if (elementRef.current) {
          elementRef.current.style.willChange = 'auto'
        }
      }, 300)

      return () => clearTimeout(timeout)
    }
  }, [isAnimating])

  return elementRef
}
```

### 5.3 Reduced Motion Support

**File:** `/src/hooks/useReducedMotion.ts`

```typescript
'use client'

import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return prefersReducedMotion
}
```

**Usage in Components:**

```typescript
'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function AnimatedComponent() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
      transition={shouldReduceMotion ? {} : { duration: 2, repeat: Infinity }}
    >
      Content
    </motion.div>
  )
}
```

### 5.4 60fps Optimization Checklist

```typescript
// 60fps optimization checklist
const optimizations = {
  // 1. Use transform instead of top/left/width/height
  '✅ GPU Properties': ['transform', 'opacity', 'filter'],

  // 2. Avoid these properties in animations
  '❌ CPU Properties': ['top', 'left', 'width', 'height', 'margin', 'padding'],

  // 3. Use requestAnimationFrame for manual animations
  'RAF Loop': 'requestAnimationFrame(() => {})',

  // 4. Debounce scroll/resize events
  'Event Throttling': 'Use lodash throttle or custom implementation',

  // 5. Use React.memo for expensive components
  'Component Memoization': 'React.memo(Component)',

  // 6. Lazy load off-screen content
  'Lazy Loading': 'IntersectionObserver or react-intersection-observer',

  // 7. Limit particle count on mobile
  'Responsive Particles': 'Reduce count by 50% on mobile',

  // 8. Use Three.js LOD for 3D objects
  'Level of Detail': 'THREE.LOD for distant objects',
}
```

---

## 6. Unique 3D Features

### 6.1 Interactive 3D Cursor Trail

**File:** `/src/components/3d/CursorTrail/CursorTrail.tsx`

```typescript
'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function CursorTrail() {
  const trailRef = useRef<THREE.Points>(null)
  const positions = useRef(new Float32Array(100 * 3))
  const mousePos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    if (!trailRef.current) return

    const pos = positions.current

    // Shift positions
    for (let i = pos.length - 1; i >= 3; i -= 3) {
      pos[i] = pos[i - 3]
      pos[i - 1] = pos[i - 4]
      pos[i - 2] = pos[i - 5]
    }

    // Add new position
    pos[0] = mousePos.current.x * 5
    pos[1] = mousePos.current.y * 5
    pos[2] = 0

    trailRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={trailRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={100}
          array={positions.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#00ff41"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
```

### 6.2 Shader Background (Cyber Wave)

**File:** `/src/components/3d/ShaderBackground/CyberWave.tsx`

```typescript
'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float time;
  uniform vec3 color1;
  uniform vec3 color2;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;

    // Create wave pattern
    float wave = sin(uv.x * 10.0 + time) * 0.5 + 0.5;
    wave *= sin(uv.y * 10.0 + time * 0.5) * 0.5 + 0.5;

    // Mix colors
    vec3 color = mix(color1, color2, wave);

    gl_FragColor = vec4(color, 0.3);
  }
`

export default function CyberWave() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return

    const material = meshRef.current.material as THREE.ShaderMaterial
    material.uniforms.time.value = state.clock.elapsedTime
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -5]} scale={[20, 20, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        uniforms={{
          time: { value: 0 },
          color1: { value: new THREE.Color('#00ff41') },
          color2: { value: new THREE.Color('#01E6DD') },
        }}
      />
    </mesh>
  )
}
```

### 6.3 Holographic Project Display

**File:** `/src/components/3d/HolographicDisplay/HolographicDisplay.tsx`

```typescript
'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, useTexture } from '@react-three/drei'
import * as THREE from 'three'

interface HolographicDisplayProps {
  imageUrl: string
  position?: [number, number, number]
}

export default function HolographicDisplay({
  imageUrl,
  position = [0, 0, 0]
}: HolographicDisplayProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const texture = useTexture(imageUrl)

  useFrame((state) => {
    if (!meshRef.current) return

    // Gentle rotation
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1
  })

  return (
    <group position={position}>
      {/* Holographic frame */}
      <mesh ref={meshRef}>
        <planeGeometry args={[2, 2.5]} />
        <MeshTransmissionMaterial
          transmission={0.9}
          thickness={0.1}
          roughness={0.2}
          chromaticAberration={0.5}
          anisotropicBlur={0.5}
          distortion={0.2}
          distortionScale={0.5}
          temporalDistortion={0.1}
        />
      </mesh>

      {/* Image display */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[1.8, 2.3]} />
        <meshBasicMaterial map={texture} transparent opacity={0.8} />
      </mesh>

      {/* Glowing border */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(2, 2.5)]} />
        <lineBasicMaterial color="#00ff41" linewidth={2} />
      </lineSegments>
    </group>
  )
}
```

---

## 7. Component Structure

```
src/
├── components/
│   ├── 3d/
│   │   ├── ThreeCanvas/
│   │   │   └── ThreeCanvas.tsx
│   │   ├── MatrixParticles/
│   │   │   ├── MatrixParticles.tsx
│   │   │   └── MatrixParticles.module.scss
│   │   ├── FloatingLogos/
│   │   │   ├── FloatingLogos.tsx
│   │   │   └── FloatingLogo.tsx
│   │   ├── ProjectShowcase/
│   │   │   ├── ProjectShowcase.tsx
│   │   │   └── Project3DCard.tsx
│   │   ├── CursorTrail/
│   │   │   └── CursorTrail.tsx
│   │   ├── ShaderBackground/
│   │   │   ├── CyberWave.tsx
│   │   │   └── shaders.ts
│   │   ├── HolographicDisplay/
│   │   │   └── HolographicDisplay.tsx
│   │   └── OptimizedScene/
│   │       └── OptimizedScene.tsx
│   │
│   ├── animations/
│   │   ├── PageTransition.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── ParallaxSection.tsx
│   │   ├── DraggableCard.tsx
│   │   └── LoadingScreen.tsx
│   │
│   ├── providers/
│   │   └── LenisProvider.tsx
│   │
│   └── layout/
│       ├── Header/
│       ├── Footer/
│       └── ...
│
├── hooks/
│   ├── useLenisScroll.ts
│   ├── useLenisLock.ts
│   ├── useReducedMotion.ts
│   ├── useAnimationCleanup.ts
│   └── use3DPerformance.ts
│
├── lib/
│   ├── animation.ts (existing)
│   ├── animationVariants.ts
│   └── three-utils.ts
│
└── styles/
    ├── globals.scss
    ├── performance.scss
    └── animations.scss
```

---

## 8. Integration Roadmap

### Phase 1: Foundation (Week 1)
- [ ] Install all required packages
- [ ] Set up LenisProvider in layout
- [ ] Create ThreeCanvas component
- [ ] Test basic smooth scrolling
- [ ] Implement useReducedMotion hook

### Phase 2: Core 3D Features (Week 2)
- [ ] Build MatrixParticles component
- [ ] Create FloatingLogos system
- [ ] Implement OptimizedScene wrapper
- [ ] Add performance monitoring
- [ ] Test on mobile devices

### Phase 3: Advanced Animations (Week 3)
- [ ] Enhance PageTransition component
- [ ] Build ScrollReveal system
- [ ] Create ParallaxSection component
- [ ] Implement micro-interactions
- [ ] Add gesture-based interactions

### Phase 4: Unique Features (Week 4)
- [ ] Build CursorTrail effect
- [ ] Create ShaderBackground (CyberWave)
- [ ] Implement HolographicDisplay
- [ ] Add Project3DCard showcase
- [ ] Polish all interactions

### Phase 5: Optimization & Testing (Week 5)
- [ ] Performance audit (60fps target)
- [ ] Mobile optimization (reduce particle count)
- [ ] Accessibility testing (reduced motion)
- [ ] Cross-browser testing
- [ ] Bundle size optimization

---

## Performance Targets

| Metric | Target | Mobile Target |
|--------|--------|---------------|
| First Contentful Paint | <1.5s | <2s |
| Largest Contentful Paint | <2s | <2.5s |
| Frame Rate | 60fps | 30-60fps |
| Bundle Size (3D) | <150KB | <100KB |
| Particle Count | 2000 | 500-1000 |
| Scroll Smoothness | Butter smooth | Native feel |

---

## Code Examples & Patterns

### Pattern 1: Combining Framer Motion + Three.js

```typescript
'use client'

import { motion } from 'framer-motion'
import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import MatrixParticles from '@/components/3d/MatrixParticles/MatrixParticles'

export default function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-screen"
    >
      {/* 3D Background */}
      <div className="absolute inset-0">
        <ThreeCanvas>
          <MatrixParticles count={2000} />
        </ThreeCanvas>
      </div>

      {/* Content with Framer Motion */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10"
      >
        <h1>Welcome</h1>
      </motion.div>
    </motion.section>
  )
}
```

### Pattern 2: Scroll-Triggered 3D Animation

```typescript
'use client'

import { useScroll, useTransform } from 'framer-motion'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

export default function Scroll3DObject() {
  const { scrollYProgress } = useScroll()
  const rotation = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2])

  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation.get()
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry />
      <meshStandardMaterial color="#00ff41" />
    </mesh>
  )
}
```

### Pattern 3: Responsive 3D Particle Count

```typescript
'use client'

import { useEffect, useState } from 'react'
import MatrixParticles from '@/components/3d/MatrixParticles/MatrixParticles'

export default function ResponsiveParticles() {
  const [particleCount, setParticleCount] = useState(2000)

  useEffect(() => {
    const updateParticleCount = () => {
      if (window.innerWidth < 768) {
        setParticleCount(500) // Mobile
      } else if (window.innerWidth < 1024) {
        setParticleCount(1000) // Tablet
      } else {
        setParticleCount(2000) // Desktop
      }
    }

    updateParticleCount()
    window.addEventListener('resize', updateParticleCount)
    return () => window.removeEventListener('resize', updateParticleCount)
  }, [])

  return <MatrixParticles count={particleCount} />
}
```

---

## Conclusion

This plan provides a comprehensive roadmap for implementing:

1. **Three.js** - Matrix particles, floating logos, 3D project showcases
2. **Lenis** - Buttery smooth scrolling with parallax effects
3. **Framer Motion** - Page transitions, scroll reveals, micro-interactions
4. **Performance** - 60fps optimization, reduced motion support, GPU acceleration
5. **Unique Features** - Cursor trails, shader backgrounds, holographic displays

**Next Steps:**
1. Install all packages from Phase 1
2. Set up LenisProvider in layout
3. Create ThreeCanvas foundation
4. Build MatrixParticles component
5. Test performance on target devices

**Estimated Timeline:** 5 weeks for full implementation

---

**Version:** 1.0
**Last Updated:** January 4, 2026
**Maintained By:** Mohsin Manzoor Bhat
