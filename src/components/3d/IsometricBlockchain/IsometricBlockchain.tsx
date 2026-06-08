'use client'

import { useRef, useMemo, memo } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import * as THREE from 'three'

interface BlockchainNode {
  position: [number, number, number]
  color: string
  scale: number
  rotationSpeed: number
  floatSpeed: number
  floatOffset: number
  connections: number[] // Indices of connected nodes
}

interface IsometricBlockchainProps {
  nodeCount?: number
  animationSpeed?: number
  glowIntensity?: number
  showGrid?: boolean
}

/**
 * BlockchainNode - Individual glowing cube representing a blockchain node
 */
const Node = memo(function Node({
  position,
  color,
  scale,
  rotationSpeed,
  floatSpeed,
  floatOffset,
}: Omit<BlockchainNode, 'connections'>) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return

    const time = state.clock.elapsedTime

    // Floating animation
    const floatY = Math.sin(time * floatSpeed + floatOffset) * 0.2
    meshRef.current.position.y = position[1] + floatY
    glowRef.current.position.y = position[1] + floatY

    // Subtle rotation
    meshRef.current.rotation.y += rotationSpeed * 0.01
    meshRef.current.rotation.x += rotationSpeed * 0.005
    glowRef.current.rotation.copy(meshRef.current.rotation)

    // Pulse glow effect
    const glowPulse = 1 + Math.sin(time * 2 + floatOffset) * 0.3
    glowRef.current.scale.setScalar(scale * 1.4 * glowPulse)
  })

  return (
    <group>
      {/* Outer glow */}
      <mesh ref={glowRef} position={position}>
        <boxGeometry args={[scale * 1.4, scale * 1.4, scale * 1.4]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Core cube */}
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[scale, scale, scale]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          metalness={0.8}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Inner bright core */}
      <mesh position={position}>
        <boxGeometry args={[scale * 0.6, scale * 0.6, scale * 0.6]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  )
})

/**
 * ConnectionLine - Animated particle line connecting two nodes
 */
const ConnectionLine = memo(function ConnectionLine({
  start,
  end,
  color,
  animationSpeed,
}: {
  start: [number, number, number]
  end: [number, number, number]
  color: string
  animationSpeed: number
}) {
  const particlesRef = useRef<THREE.Points>(null)
  const lineRef = useRef<THREE.Line>(null)

  const particleCount = 20

  // Create particle positions along the line
  const { positions, geometry } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const geometry = new THREE.BufferGeometry()

    for (let i = 0; i < particleCount; i++) {
      const t = i / (particleCount - 1)
      positions[i * 3] = start[0] + (end[0] - start[0]) * t
      positions[i * 3 + 1] = start[1] + (end[1] - start[1]) * t
      positions[i * 3 + 2] = start[2] + (end[2] - start[2]) * t
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { positions, geometry }
  }, [start, end])

  // Animate particles moving along the line
  useFrame((state) => {
    if (!particlesRef.current) return

    const time = state.clock.elapsedTime * animationSpeed
    const positionAttribute = particlesRef.current.geometry.attributes.position

    for (let i = 0; i < particleCount; i++) {
      // Create a wave effect along the line
      const t = ((i / particleCount + time * 0.2) % 1)
      const x = start[0] + (end[0] - start[0]) * t
      const y = start[1] + (end[1] - start[1]) * t
      const z = start[2] + (end[2] - start[2]) * t

      positionAttribute.setXYZ(i, x, y, z)
    }

    positionAttribute.needsUpdate = true
  })

  // Static connection line
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array([
      start[0], start[1], start[2],
      end[0], end[1], end[2],
    ])
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [start, end])

  return (
    <group>
      {/* Static line */}
      <line ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial
          color={color}
          transparent
          opacity={0.15}
          toneMapped={false}
        />
      </line>

      {/* Animated particles */}
      <points ref={particlesRef} geometry={geometry}>
        <pointsMaterial
          color={color}
          size={0.08}
          transparent
          opacity={0.8}
          toneMapped={false}
          sizeAttenuation
        />
      </points>
    </group>
  )
})

/**
 * GridBackground - Optional isometric grid floor
 */
const GridBackground = memo(function GridBackground() {
  return (
    <group rotation={[0, 0, 0]} position={[0, -3, 0]}>
      <gridHelper
        args={[20, 20, '#1a4d5c', '#0d2630']}
        rotation={[0, Math.PI / 4, 0]}
      />
    </group>
  )
})

/**
 * IsometricBlockchain - Main component
 *
 * Creates an isometric view of a blockchain network with glowing nodes
 * and animated particle connections in a professional cyan/blue color scheme.
 *
 * Features:
 * - Isometric camera angle (not perspective)
 * - 5-7 blockchain nodes as glowing cubes
 * - Animated particle connections between nodes
 * - Subtle floating and rotation animations
 * - Cyan/blue glow effects
 * - Optional grid background
 * - Optimized performance with memoization
 *
 * Usage:
 * ```tsx
 * <ThreeCanvas>
 *   <IsometricBlockchain nodeCount={7} showGrid={true} />
 * </ThreeCanvas>
 * ```
 */
const IsometricBlockchain = memo(function IsometricBlockchain({
  nodeCount = 7,
  animationSpeed = 1,
  glowIntensity = 1.5,
  showGrid = true,
}: IsometricBlockchainProps) {
  // Define blockchain nodes with deterministic positioning (no Math.random for SSR)
  const nodes: BlockchainNode[] = useMemo(() => {
    const nodePositions: [number, number, number][] = [
      [0, 0, 0],          // Center node
      [-2.5, 1.5, -1],    // Top left
      [2.5, 1.5, -1],     // Top right
      [-3, -1, 1],        // Bottom left
      [3, -1, 1],         // Bottom right
      [0, 2.5, -2],       // Top center
      [0, -2, 2],         // Bottom center
    ]

    const colors = [
      '#06b6d4', // Cyan (primary)
      '#0891b2', // Cyan darker
      '#3b82f6', // Blue
      '#2563eb', // Blue darker
      '#0ea5e9', // Sky blue
      '#14b8a6', // Teal
      '#0284c7', // Light blue
    ]

    return nodePositions.slice(0, nodeCount).map((pos, i) => ({
      position: pos,
      color: colors[i % colors.length],
      scale: 0.6 + (i * 0.07) % 0.3, // Deterministic scale variation
      rotationSpeed: 0.5 + (i * 0.13) % 0.5,
      floatSpeed: 0.8 + (i * 0.17) % 0.6,
      floatOffset: (i * 1.23), // Deterministic offset
      connections: i === 0 ? [1, 2, 3, 4, 5, 6].filter(idx => idx < nodeCount) : [0], // Center connected to all
    }))
  }, [nodeCount])

  return (
    <>
      {/* Isometric camera setup */}
      <OrthographicCamera
        makeDefault
        zoom={80}
        position={[5, 5, 5]}
        rotation={[-Math.PI / 6, Math.PI / 4, 0]}
      />

      {/* Ambient lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[0, 3, 0]} intensity={glowIntensity} color="#06b6d4" />
      <pointLight position={[-3, 0, 3]} intensity={glowIntensity * 0.6} color="#3b82f6" />
      <pointLight position={[3, 0, 3]} intensity={glowIntensity * 0.6} color="#0ea5e9" />

      {/* Background gradient (fog) */}
      <fog attach="fog" args={['#0a0f1a', 8, 20]} />

      {/* Optional grid */}
      {showGrid && <GridBackground />}

      {/* Blockchain nodes */}
      {nodes.map((node, idx) => (
        <Node key={idx} {...node} />
      ))}

      {/* Connection lines between nodes */}
      {nodes.map((node, idx) =>
        node.connections.map((targetIdx) => {
          const target = nodes[targetIdx]
          if (!target) return null

          return (
            <ConnectionLine
              key={`${idx}-${targetIdx}`}
              start={node.position}
              end={target.position}
              color={node.color}
              animationSpeed={animationSpeed}
            />
          )
        })
      )}
    </>
  )
})

IsometricBlockchain.displayName = 'IsometricBlockchain'

export default IsometricBlockchain
