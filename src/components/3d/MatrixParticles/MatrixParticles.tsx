'use client'

import { useRef, useMemo, memo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { COLORS } from '@/lib/constants'
import { getResponsiveParticleCount, randomBetween } from '@/lib/utils'

interface MatrixParticlesProps {
  /** Number of particles (auto-calculated by default based on device) */
  count?: number
  /** Particle fall speed multiplier */
  speed?: number
  /** Particle size */
  size?: number
  /** Color of particles (defaults to CyberFort primary green) */
  color?: string
  /** Opacity of particles */
  opacity?: number
}

/**
 * MatrixParticles - Iconic Matrix "digital rain" particle system
 *
 * Features:
 * - Responsive particle count based on device capabilities
 * - Smooth falling animation with random speeds
 * - Optimized using InstancedMesh for performance
 * - CyberFort green glow effect
 * - Memoized to prevent unnecessary re-renders
 *
 * Performance:
 * - Mobile: 500 particles
 * - Tablet: 1000 particles
 * - Desktop: 2000 particles
 * - Large screens: 3000 particles
 */
const MatrixParticles = memo(function MatrixParticles({
  count,
  speed = 1,
  size = 0.05,
  color = COLORS.primary,
  opacity = 0.6,
}: MatrixParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)

  // Get responsive particle count
  const particleCount = count || getResponsiveParticleCount()

  // Generate particles with random positions and velocities
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < particleCount; i++) {
      temp.push({
        position: new THREE.Vector3(
          randomBetween(-10, 10),
          randomBetween(-10, 10),
          randomBetween(-10, 0)
        ),
        velocity: randomBetween(0.01, 0.05) * speed,
        scale: randomBetween(0.5, 1.5),
      })
    }
    return temp
  }, [particleCount, speed])

  // Animate particles falling
  useFrame((state, delta) => {
    if (!meshRef.current) return

    const mesh = meshRef.current
    const matrix = new THREE.Matrix4()

    particles.forEach((particle, i) => {
      // Update Y position (falling)
      particle.position.y -= particle.velocity * delta * 60

      // Reset particle to top when it falls below viewport
      if (particle.position.y < -10) {
        particle.position.y = 10
        particle.position.x = randomBetween(-10, 10)
        particle.position.z = randomBetween(-10, 0)
      }

      // Apply transformation to instanced mesh
      matrix.setPosition(particle.position)
      matrix.scale(
        new THREE.Vector3(
          particle.scale * size,
          particle.scale * size,
          particle.scale * size
        )
      )
      mesh.setMatrixAt(i, matrix)
    })

    // Update the instance matrix
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, particleCount]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        toneMapped={false}
      />
    </instancedMesh>
  )
})

MatrixParticles.displayName = 'MatrixParticles'

export default MatrixParticles
