/**
 * Type definitions for IsometricComputer component
 */

export interface FloatingObjectProps {
  position: [number, number, number]
  color: string
  type: 'sphere' | 'box' | 'torus'
  scale: number
  floatSpeed: number
  floatOffset: number
  rotationSpeed: number
}

export interface IsometricComputerProps {
  /** Speed multiplier for all animations (default: 1) */
  animationSpeed?: number
  /** Intensity of the screen glow effect (default: 1.5) */
  screenGlowIntensity?: number
  /** Whether to show floating decorative objects (default: true) */
  showFloatingObjects?: boolean
  /** Number of floating objects to display (default: 8) */
  floatingObjectCount?: number
}

export type FloatingObjectType = 'sphere' | 'box' | 'torus'

export interface ComputerComponent {
  position: [number, number, number]
  rotation?: [number, number, number]
  color: string
}
