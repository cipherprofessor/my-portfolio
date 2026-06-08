'use client'

import { useRef, useMemo, memo } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrthographicCamera, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingObjectProps {
  position: [number, number, number]
  color: string
  type: 'sphere' | 'box' | 'torus'
  scale: number
  floatSpeed: number
  floatOffset: number
  rotationSpeed: number
}

interface IsometricComputerProps {
  animationSpeed?: number
  screenGlowIntensity?: number
  showFloatingObjects?: boolean
  floatingObjectCount?: number
}

/**
 * FloatingObject - Decorative emoji-like geometric shapes
 */
const FloatingObject = memo(function FloatingObject({
  position,
  color,
  type,
  scale,
  floatSpeed,
  floatOffset,
  rotationSpeed,
}: FloatingObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.elapsedTime

    // Floating animation
    const floatY = Math.sin(time * floatSpeed + floatOffset) * 0.4
    const floatX = Math.cos(time * floatSpeed * 0.7 + floatOffset) * 0.2
    meshRef.current.position.y = position[1] + floatY
    meshRef.current.position.x = position[0] + floatX

    // Gentle rotation
    meshRef.current.rotation.x += rotationSpeed * 0.01
    meshRef.current.rotation.y += rotationSpeed * 0.015
  })

  const geometry = useMemo(() => {
    switch (type) {
      case 'sphere':
        return <sphereGeometry args={[scale, 16, 16]} />
      case 'box':
        return <boxGeometry args={[scale, scale, scale]} />
      case 'torus':
        return <torusGeometry args={[scale * 0.6, scale * 0.3, 12, 16]} />
      default:
        return <sphereGeometry args={[scale, 16, 16]} />
    }
  }, [type, scale])

  return (
    <mesh ref={meshRef} position={position}>
      {geometry}
      <meshStandardMaterial
        color={color}
        roughness={0.7}
        metalness={0.1}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  )
})

/**
 * Monitor - The main screen component with glowing display
 */
const Monitor = memo(function Monitor() {
  const screenRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!screenRef.current) return
    const time = state.clock.elapsedTime

    // Gentle screen glow pulse
    const material = screenRef.current.material as THREE.MeshStandardMaterial
    material.emissiveIntensity = 1.5 + Math.sin(time * 1.5) * 0.3
  })

  return (
    <group position={[0, 1.2, 0]} rotation={[0, 0, 0]}>
      {/* Monitor casing - back */}
      <RoundedBox args={[2, 1.5, 0.2]} radius={0.05} position={[0, 0, 0]}>
        <meshStandardMaterial color="#FF6B35" roughness={0.8} metalness={0.1} />
      </RoundedBox>

      {/* Screen bezel */}
      <RoundedBox args={[1.8, 1.3, 0.15]} radius={0.04} position={[0, 0, 0.11]}>
        <meshStandardMaterial color="#FFB84D" roughness={0.7} metalness={0.1} />
      </RoundedBox>

      {/* Screen display (glowing) */}
      <mesh ref={screenRef} position={[0, 0, 0.12]}>
        <planeGeometry args={[1.6, 1.1]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#7dd3fc"
          emissiveIntensity={1.5}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Screen reflection/highlight */}
      <mesh position={[0.3, 0.2, 0.13]} rotation={[0, 0, -0.3]}>
        <planeGeometry args={[0.4, 0.3]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Monitor stand */}
      <RoundedBox args={[0.3, 0.4, 0.25]} radius={0.03} position={[0, -0.95, -0.05]}>
        <meshStandardMaterial color="#FDE4A6" roughness={0.8} metalness={0.1} />
      </RoundedBox>

      {/* Monitor base */}
      <RoundedBox args={[0.8, 0.1, 0.6]} radius={0.03} position={[0, -1.3, -0.05]}>
        <meshStandardMaterial color="#FF6B35" roughness={0.8} metalness={0.1} />
      </RoundedBox>
    </group>
  )
})

/**
 * Keyboard - Chunky retro keyboard
 */
const Keyboard = memo(function Keyboard() {
  // Generate keyboard keys deterministically
  const keys = useMemo(() => {
    const keyGrid = []
    const rows = 4
    const cols = 12
    const keySize = 0.12
    const keySpacing = 0.15
    const startX = -(cols * keySpacing) / 2 + keySpacing / 2
    const startY = -(rows * keySpacing) / 2 + keySpacing / 2

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        keyGrid.push({
          position: [
            startX + col * keySpacing,
            startY + row * keySpacing,
            0.08,
          ] as [number, number, number],
          scale: keySize,
        })
      }
    }
    return keyGrid
  }, [])

  return (
    <group position={[0, -0.5, 0.8]} rotation={[-0.1, 0, 0]}>
      {/* Keyboard base */}
      <RoundedBox args={[2.2, 0.8, 0.15]} radius={0.04} position={[0, 0, 0]}>
        <meshStandardMaterial color="#FFB84D" roughness={0.8} metalness={0.1} />
      </RoundedBox>

      {/* Individual keys */}
      {keys.map((key, idx) => (
        <RoundedBox
          key={idx}
          args={[key.scale, key.scale, 0.06]}
          radius={0.015}
          position={key.position}
        >
          <meshStandardMaterial color="#FDE4A6" roughness={0.9} metalness={0.05} />
        </RoundedBox>
      ))}
    </group>
  )
})

/**
 * Mouse - Cute computer mouse
 */
const Mouse = memo(function Mouse() {
  const mouseRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!mouseRef.current) return
    const time = state.clock.elapsedTime

    // Subtle wiggle animation
    mouseRef.current.rotation.z = Math.sin(time * 2) * 0.05
  })

  return (
    <group ref={mouseRef} position={[1.3, -0.5, 0.5]} rotation={[-0.1, -0.3, 0]}>
      {/* Mouse body */}
      <RoundedBox args={[0.35, 0.5, 0.25]} radius={0.08} position={[0, 0, 0]}>
        <meshStandardMaterial color="#FF6B35" roughness={0.8} metalness={0.1} />
      </RoundedBox>

      {/* Mouse buttons */}
      <RoundedBox args={[0.15, 0.2, 0.24]} radius={0.03} position={[-0.08, 0.1, 0.13]}>
        <meshStandardMaterial color="#FFB84D" roughness={0.9} metalness={0.05} />
      </RoundedBox>
      <RoundedBox args={[0.15, 0.2, 0.24]} radius={0.03} position={[0.08, 0.1, 0.13]}>
        <meshStandardMaterial color="#FFB84D" roughness={0.9} metalness={0.05} />
      </RoundedBox>

      {/* Scroll wheel */}
      <mesh position={[0, 0.05, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.08, 12]} />
        <meshStandardMaterial color="#FDE4A6" roughness={0.7} metalness={0.1} />
      </mesh>
    </group>
  )
})

/**
 * Desk - Simple desk surface
 */
const Desk = memo(function Desk() {
  return (
    <group position={[0, -1.5, 0]}>
      <RoundedBox args={[4, 0.2, 3]} radius={0.05}>
        <meshStandardMaterial color="#FDE4A6" roughness={0.9} metalness={0.05} />
      </RoundedBox>
    </group>
  )
})

/**
 * IsometricComputer - Main component
 *
 * A playful 3D isometric computer setup inspired by Pixel Rise design.
 * Features a retro computer with monitor, keyboard, and mouse in warm
 * orange/yellow color scheme with floating decorative objects.
 *
 * Features:
 * - Isometric orthographic view
 * - Orange/yellow color palette (#FF6B35, #FFB84D, #FDE4A6)
 * - Chunky, playful proportions
 * - Glowing screen with light blue display
 * - Subtle floating and wiggle animations
 * - Matte, clay-like materials
 * - Optional floating decorative objects
 *
 * Usage:
 * ```tsx
 * <ThreeCanvas>
 *   <IsometricComputer showFloatingObjects={true} />
 * </ThreeCanvas>
 * ```
 */
const IsometricComputer = memo(function IsometricComputer({
  animationSpeed = 1,
  screenGlowIntensity = 1.5,
  showFloatingObjects = true,
  floatingObjectCount = 8,
}: IsometricComputerProps) {
  const groupRef = useRef<THREE.Group>(null)

  // Gentle rotation of entire scene
  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.elapsedTime * animationSpeed

    // Subtle floating of entire computer setup
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.1
  })

  // Generate floating objects deterministically (no Math.random for SSR)
  const floatingObjects = useMemo(() => {
    const objects: FloatingObjectProps[] = []
    const types: Array<'sphere' | 'box' | 'torus'> = ['sphere', 'box', 'torus']
    const colors = ['#FF6B35', '#FFB84D', '#FDE4A6', '#7dd3fc', '#fca5a5']

    for (let i = 0; i < floatingObjectCount; i++) {
      const angle = (i / floatingObjectCount) * Math.PI * 2
      const radius = 3.5 + (i * 0.31) % 1.5

      objects.push({
        position: [
          Math.cos(angle) * radius,
          (i * 0.47 - 2) % 4 - 1, // Deterministic Y position
          Math.sin(angle) * radius,
        ],
        color: colors[i % colors.length],
        type: types[i % types.length],
        scale: 0.15 + (i * 0.13) % 0.2,
        floatSpeed: 0.6 + (i * 0.17) % 0.5,
        floatOffset: i * 0.71,
        rotationSpeed: 0.3 + (i * 0.11) % 0.4,
      })
    }

    return objects
  }, [floatingObjectCount])

  return (
    <>
      {/* Isometric camera setup */}
      <OrthographicCamera
        makeDefault
        zoom={60}
        position={[8, 6, 8]}
        rotation={[-Math.PI / 6, Math.PI / 4, 0]}
      />

      {/* Lighting setup */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-3, 4, -3]} intensity={0.3} color="#FFB84D" />

      {/* Screen glow point lights */}
      <pointLight
        position={[0, 1.2, 1]}
        intensity={screenGlowIntensity}
        color="#7dd3fc"
        distance={4}
      />
      <pointLight
        position={[0, 1.2, -1]}
        intensity={screenGlowIntensity * 0.5}
        color="#7dd3fc"
        distance={3}
      />

      {/* Background gradient (fog) */}
      <fog attach="fog" args={['#fef3c7', 15, 30]} />

      {/* Main computer group */}
      <group ref={groupRef}>
        <Desk />
        <Monitor />
        <Keyboard />
        <Mouse />
      </group>

      {/* Floating decorative objects */}
      {showFloatingObjects && floatingObjects.map((obj, idx) => (
        <FloatingObject key={idx} {...obj} />
      ))}
    </>
  )
})

IsometricComputer.displayName = 'IsometricComputer'

export default IsometricComputer
