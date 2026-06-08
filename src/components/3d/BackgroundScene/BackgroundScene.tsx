'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas'
import MatrixParticles from '@/components/3d/MatrixParticles'

interface BackgroundSceneProps {
  className?: string
  /** Show matrix particles (default: true) */
  showParticles?: boolean
  /** Particle speed multiplier */
  particleSpeed?: number
  /** Performance mode */
  performanceMode?: 'high' | 'low' | 'auto'
}

/**
 * BackgroundScene - Ready-to-use 3D background with Matrix particles
 *
 * This component combines ThreeCanvas and MatrixParticles into a single
 * easy-to-use background component. Perfect for hero sections and full-page backgrounds.
 *
 * Usage:
 * ```tsx
 * <div className="relative min-h-screen">
 *   <BackgroundScene className="fixed inset-0 -z-10" />
 *   <YourContent />
 * </div>
 * ```
 */
export default function BackgroundScene({
  className = '',
  showParticles = true,
  particleSpeed = 1,
  performanceMode = 'auto',
}: BackgroundSceneProps) {
  return (
    <div className={className}>
      <ThreeCanvas performanceMode={performanceMode}>
        {showParticles && <MatrixParticles speed={particleSpeed} />}
        {/* Add ambient light for better visibility */}
        <ambientLight intensity={0.5} />
      </ThreeCanvas>
    </div>
  )
}
