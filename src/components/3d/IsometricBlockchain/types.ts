/**
 * Type definitions for IsometricBlockchain component
 */

export interface BlockchainNode {
  /** 3D position of the node [x, y, z] */
  position: [number, number, number]
  /** Hex color code for the node */
  color: string
  /** Size multiplier for the node (0.5 - 1.5 recommended) */
  scale: number
  /** Rotation speed multiplier */
  rotationSpeed: number
  /** Floating animation speed */
  floatSpeed: number
  /** Phase offset for floating animation */
  floatOffset: number
  /** Indices of connected nodes */
  connections: number[]
}

export interface IsometricBlockchainProps {
  /** Number of blockchain nodes to display (5-7 recommended) */
  nodeCount?: number
  /** Speed multiplier for all animations */
  animationSpeed?: number
  /** Intensity of glow and lighting effects */
  glowIntensity?: number
  /** Show the isometric grid background */
  showGrid?: boolean
}

export interface NodeProps extends Omit<BlockchainNode, 'connections'> {}

export interface ConnectionLineProps {
  /** Start position [x, y, z] */
  start: [number, number, number]
  /** End position [x, y, z] */
  end: [number, number, number]
  /** Hex color code for the connection */
  color: string
  /** Animation speed for particle flow */
  animationSpeed: number
}

/**
 * Preset configurations for different use cases
 */
export const BLOCKCHAIN_PRESETS = {
  /** High energy, vibrant visualization */
  energetic: {
    nodeCount: 7,
    animationSpeed: 2,
    glowIntensity: 3,
    showGrid: true,
  },

  /** Professional, corporate look */
  professional: {
    nodeCount: 6,
    animationSpeed: 0.8,
    glowIntensity: 1.2,
    showGrid: true,
  },

  /** Minimal, subtle background */
  minimal: {
    nodeCount: 5,
    animationSpeed: 0.5,
    glowIntensity: 1,
    showGrid: false,
  },

  /** Balanced default */
  balanced: {
    nodeCount: 7,
    animationSpeed: 1,
    glowIntensity: 1.5,
    showGrid: true,
  },

  /** Mobile optimized */
  mobile: {
    nodeCount: 5,
    animationSpeed: 0.8,
    glowIntensity: 1.2,
    showGrid: false,
  },
} as const

export type BlockchainPreset = keyof typeof BLOCKCHAIN_PRESETS

/**
 * Color schemes for different blockchain themes
 */
export const COLOR_SCHEMES = {
  /** Cyan/Blue (default) */
  cyber: ['#06b6d4', '#0891b2', '#3b82f6', '#2563eb', '#0ea5e9', '#14b8a6', '#0284c7'],

  /** Purple/Pink for Ethereum theme */
  ethereum: ['#627EEA', '#8A9BFF', '#5E76D7', '#7B8FE8', '#9BA9F2', '#B8C3F9', '#6B81EA'],

  /** Green/Teal for eco-blockchain */
  eco: ['#10b981', '#059669', '#14b8a6', '#0d9488', '#22c55e', '#16a34a', '#15803d'],

  /** Orange/Red for energy */
  energy: ['#f97316', '#ea580c', '#fb923c', '#dc2626', '#f59e0b', '#d97706', '#ef4444'],

  /** Blue/Indigo for security */
  secure: ['#3b82f6', '#2563eb', '#4f46e5', '#4338ca', '#6366f1', '#5b21b6', '#6d28d9'],

  /** Pink/Purple for DeFi */
  defi: ['#ec4899', '#d946ef', '#a855f7', '#c026d3', '#e879f9', '#f0abfc', '#d946ef'],
} as const

export type ColorScheme = keyof typeof COLOR_SCHEMES
