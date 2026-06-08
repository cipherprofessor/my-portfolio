'use client'

import { useRef, useState, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei'
import * as THREE from 'three'
import { TechStackData, TechCategory } from '@/data/techStack'
import { prefersReducedMotion } from '@/lib/utils'
import { useTheme } from 'next-themes'

interface IsometricTechSceneProps {
  data: TechStackData
}

interface IsometricPlatformProps {
  category: TechCategory
  position: [number, number, number]
  isHovered: boolean
  onHover: (id: string | null) => void
  categoryColor: string
  isDark: boolean
}

/**
 * IsometricPlatform - Individual tech category platform
 */
function IsometricPlatform({
  category,
  position,
  isHovered,
  onHover,
  categoryColor,
  isDark,
}: IsometricPlatformProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  // Platform base color based on theme
  const platformBaseColor = isDark ? '#1a1a24' : '#e5e7eb'
  const textColor = isDark ? '#c5c9d3' : '#4b5563'
  const textHoverColor = isDark ? '#ffffff' : '#111827'
  const outlineColor = isDark ? '#000000' : '#ffffff'

  // Animate platform on hover
  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return

    // Hover animation
    const targetY = isHovered ? position[1] + 0.3 : position[1]
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.1
    )

    // Glow pulse effect
    if (isHovered) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 0.8
      glowRef.current.scale.setScalar(1 + pulse * 0.1)
    }

    // Idle floating animation when not hovered
    if (!isHovered) {
      const floatOffset = Math.sin(state.clock.elapsedTime + position[0]) * 0.05
      meshRef.current.position.y = position[1] + floatOffset
    }
  })

  return (
    <group position={position}>
      {/* Glow layer */}
      <mesh ref={glowRef} position={[0, -0.5, 0]}>
        <boxGeometry args={[2.2, 0.1, 2.2]} />
        <meshBasicMaterial
          color={categoryColor}
          transparent
          opacity={isHovered ? 0.4 : 0.2}
        />
      </mesh>

      {/* Main platform */}
      <mesh
        ref={meshRef}
        onPointerOver={() => onHover(category.id)}
        onPointerOut={() => onHover(null)}
        castShadow
      >
        <boxGeometry args={[2, 1, 2]} />
        <meshStandardMaterial
          color={isHovered ? categoryColor : platformBaseColor}
          emissive={categoryColor}
          emissiveIntensity={isHovered ? (isDark ? 0.5 : 0.3) : (isDark ? 0.1 : 0.05)}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Platform edges (wireframe effect) */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2, 1, 2)]} />
        <lineBasicMaterial color={categoryColor} linewidth={2} />
      </lineSegments>

      {/* Category label */}
      <Text
        position={[0, 0.8, 0]}
        fontSize={0.25}
        color={isHovered ? textHoverColor : textColor}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor={outlineColor}
      >
        {category.label.toUpperCase()}
      </Text>

      {/* Tech count badge */}
      <mesh position={[0.8, 0.7, 0.8]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={categoryColor}
          emissive={categoryColor}
          emissiveIntensity={isDark ? 1 : 0.7}
        />
      </mesh>
      <Text
        position={[0.8, 0.7, 0.9]}
        fontSize={0.15}
        color={isDark ? "#000000" : "#ffffff"}
        anchorX="center"
        anchorY="middle"
      >
        {category.technologies.length}
      </Text>

      {/* Tech icons/names floating above platform */}
      {isHovered &&
        category.technologies.slice(0, 3).map((tech, idx) => (
          <Text
            key={tech}
            position={[
              (idx - 1) * 0.6,
              1.5 + idx * 0.3,
              0,
            ]}
            fontSize={0.12}
            color={textHoverColor}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.005}
            outlineColor={outlineColor}
          >
            {tech}
          </Text>
        ))}
    </group>
  )
}

/**
 * ConnectionLine - Glowing line connecting related platforms
 */
function ConnectionLine({
  start,
  end,
  color,
  isActive,
}: {
  start: [number, number, number]
  end: [number, number, number]
  color: string
  isActive: boolean
}) {
  const lineRef = useRef<THREE.Line>(null)

  useFrame((state) => {
    if (!lineRef.current) return

    // Pulse animation
    const material = lineRef.current.material as THREE.LineBasicMaterial
    const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.3 + 0.7
    material.opacity = isActive ? pulse : 0.2
  })

  const points = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(start[0], start[1] + 2, start[2]),
      new THREE.Vector3(end[0], end[1] + 2, end[2]),
      new THREE.Vector3(...end)
    )
    return curve.getPoints(50)
  }, [start, end])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [points])

  return (
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={isActive ? 0.8 : 0.2}
        linewidth={2}
      />
    </line>
  )
}

/**
 * IsometricTechScene - Main 3D scene
 */
export default function IsometricTechScene({ data }: IsometricTechSceneProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
  const reducedMotion = typeof window !== 'undefined' ? prefersReducedMotion() : false
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? (resolvedTheme || theme) === 'dark' : true

  // Theme-aware colors
  const fogColor = isDark ? '#0a0a0a' : '#f3f4f6'
  const gridCenterColor = isDark ? '#00ff41' : '#01E6DD'
  const gridColor = isDark ? '#1a1a24' : '#d1d5db'
  const ambientIntensity = isDark ? 0.3 : 0.6
  const pointLightIntensity = isDark ? 0.8 : 1.2

  // Calculate platform positions in isometric layout
  const platformPositions = useMemo(() => {
    const positions: Record<string, [number, number, number]> = {}
    const categories = data.categories

    // Isometric grid layout
    const radius = 4
    const angleStep = (Math.PI * 2) / categories.length

    categories.forEach((category, idx) => {
      const angle = angleStep * idx - Math.PI / 2
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = 0

      positions[category.id] = [x, y, z]
    })

    return positions
  }, [data.categories])

  // Connection data (which platforms connect to which)
  const connections = useMemo(() => {
    return [
      { from: 'frontend', to: 'backend', color: '#06b6d4' },
      { from: 'backend', to: 'database', color: '#10b981' },
      { from: 'frontend', to: 'blockchain', color: '#a855f7' },
      { from: 'backend', to: 'devops', color: '#f97316' },
      { from: 'devops', to: 'database', color: '#3b82f6' },
    ]
  }, [])

  if (reducedMotion) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-bg-primary transition-colors duration-300">
        <p className="text-text-secondary">3D visualization disabled (reduced motion)</p>
      </div>
    )
  }

  return (
    <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      {/* Camera */}
      <PerspectiveCamera makeDefault position={[0, 8, 12]} fov={50} />

      {/* Lights */}
      <ambientLight intensity={ambientIntensity} />
      <pointLight position={[10, 10, 10]} intensity={pointLightIntensity} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#a855f7" />
      <spotLight
        position={[0, 15, 0]}
        angle={0.5}
        penumbra={1}
        intensity={isDark ? 0.5 : 0.7}
        castShadow
        color={gridCenterColor}
      />

      {/* Fog for depth */}
      <fog attach="fog" args={[fogColor, 10, 30]} />

      {/* Platforms */}
      {data.categories.map((category) => (
        <IsometricPlatform
          key={category.id}
          category={category}
          position={platformPositions[category.id]}
          isHovered={hoveredCategory === category.id}
          onHover={setHoveredCategory}
          categoryColor={category.color}
          isDark={isDark}
        />
      ))}

      {/* Connection lines */}
      {connections.map((conn, idx) => {
        const start = platformPositions[conn.from]
        const end = platformPositions[conn.to]
        if (!start || !end) return null

        const isActive =
          hoveredCategory === conn.from || hoveredCategory === conn.to

        return (
          <ConnectionLine
            key={idx}
            start={start}
            end={end}
            color={conn.color}
            isActive={isActive}
          />
        )
      })}

      {/* Grid floor */}
      <gridHelper
        args={[20, 20, gridCenterColor, gridColor]}
        position={[0, -1, 0]}
        rotation={[0, 0, 0]}
      />

      {/* Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={10}
        maxDistance={20}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.5}
        autoRotate={!hoveredCategory}
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}
