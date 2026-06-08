'use client'

import { Canvas } from '@react-three/fiber'
import { ReactNode, Suspense } from 'react'
import { THREE_D_SETTINGS } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

interface ThreeCanvasProps {
  children: ReactNode
  className?: string
  /** Performance mode: 'high' for desktop, 'low' for mobile */
  performanceMode?: 'high' | 'low' | 'auto'
  /** Enable shadows (expensive, use sparingly) */
  shadows?: boolean
}

/**
 * ThreeCanvas - Foundation component for all Three.js 3D scenes
 *
 * Features:
 * - Optimized performance settings based on device
 * - Respects user's reduced motion preferences
 * - Configurable camera and rendering options
 * - Suspense boundary for async loading
 *
 * Usage:
 * ```tsx
 * <ThreeCanvas>
 *   <MatrixParticles />
 *   <FloatingLogos />
 * </ThreeCanvas>
 * ```
 */
export default function ThreeCanvas({
  children,
  className = '',
  performanceMode = 'auto',
  shadows = false,
}: ThreeCanvasProps) {
  // Respect user's accessibility preferences
  const reducedMotion = typeof window !== 'undefined' ? prefersReducedMotion() : false

  // Determine performance settings
  const getPerformanceSettings = () => {
    if (performanceMode === 'low') {
      return { dpr: 1, antialias: false }
    }
    if (performanceMode === 'high') {
      return { dpr: [1, 2], antialias: true }
    }
    // Auto mode - detect device capabilities
    return {
      dpr: THREE_D_SETTINGS.pixelRatio,
      antialias: true,
    }
  }

  const performanceSettings = getPerformanceSettings()

  // If user prefers reduced motion, render minimal/static version
  if (reducedMotion) {
    return (
      <div
        className={`w-full h-full bg-dark ${className}`}
        role="presentation"
        aria-hidden="true"
      />
    )
  }

  return (
    <div className={`w-full h-full ${className}`} role="presentation" aria-hidden="true">
      <Canvas
        dpr={performanceSettings.dpr}
        gl={{
          antialias: performanceSettings.antialias,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        camera={{
          fov: THREE_D_SETTINGS.camera.fov,
          near: THREE_D_SETTINGS.camera.near,
          far: THREE_D_SETTINGS.camera.far,
          position: THREE_D_SETTINGS.camera.position,
        }}
        shadows={shadows}
        flat={!shadows} // Optimize for flat scenes when shadows are disabled
        frameloop="always"
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  )
}
