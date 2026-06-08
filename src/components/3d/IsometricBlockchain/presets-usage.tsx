/**
 * Example: Using Presets and Color Schemes
 *
 * This file demonstrates how to use the predefined presets and color schemes
 * for quick customization of the IsometricBlockchain component.
 */

'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas'
import IsometricBlockchain from '@/components/3d/IsometricBlockchain'
import { BLOCKCHAIN_PRESETS } from './types'

/**
 * Example 1: Using Presets
 */
export function PresetExample() {
  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          {/* Use the professional preset */}
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS.professional} />
        </ThreeCanvas>
      </div>

      {/* Your content */}
    </section>
  )
}

/**
 * Example 2: All Available Presets
 */
export function AllPresetsDemo() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {/* Energetic Preset */}
      <div className="relative h-96 border border-cyan-500/20 rounded-lg overflow-hidden">
        <ThreeCanvas>
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS.energetic} />
        </ThreeCanvas>
        <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded text-white text-sm">
          Energetic
        </div>
      </div>

      {/* Professional Preset */}
      <div className="relative h-96 border border-cyan-500/20 rounded-lg overflow-hidden">
        <ThreeCanvas>
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS.professional} />
        </ThreeCanvas>
        <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded text-white text-sm">
          Professional
        </div>
      </div>

      {/* Minimal Preset */}
      <div className="relative h-96 border border-cyan-500/20 rounded-lg overflow-hidden">
        <ThreeCanvas>
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS.minimal} />
        </ThreeCanvas>
        <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded text-white text-sm">
          Minimal
        </div>
      </div>

      {/* Balanced Preset */}
      <div className="relative h-96 border border-cyan-500/20 rounded-lg overflow-hidden">
        <ThreeCanvas>
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS.balanced} />
        </ThreeCanvas>
        <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded text-white text-sm">
          Balanced
        </div>
      </div>
    </div>
  )
}

/**
 * Example 3: Modifying a Preset
 */
export function ModifiedPresetExample() {
  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          {/* Start with professional preset, but modify specific values */}
          <IsometricBlockchain
            {...BLOCKCHAIN_PRESETS.professional}
            animationSpeed={1.5} // Override animation speed
            nodeCount={7}        // Override node count
          />
        </ThreeCanvas>
      </div>

      {/* Your content */}
    </section>
  )
}

/**
 * Example 4: Responsive Preset Selection
 */
export function ResponsivePresetExample() {
  // In a real component, you'd use a hook to detect screen size
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas performanceMode="auto">
          {/* Use mobile preset on small screens, professional on desktop */}
          <IsometricBlockchain
            {...(isMobile ? BLOCKCHAIN_PRESETS.mobile : BLOCKCHAIN_PRESETS.professional)}
          />
        </ThreeCanvas>
      </div>

      {/* Your content */}
    </section>
  )
}

/**
 * Example 5: With Custom Hook for Dynamic Presets
 */
import { useState, useEffect } from 'react'

function useBlockchainPreset() {
  const [preset, setPreset] = useState(BLOCKCHAIN_PRESETS.balanced)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth

      if (width < 768) {
        setPreset(BLOCKCHAIN_PRESETS.mobile)
      } else if (width < 1024) {
        setPreset(BLOCKCHAIN_PRESETS.minimal)
      } else {
        setPreset(BLOCKCHAIN_PRESETS.professional)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return preset
}

export function DynamicPresetExample() {
  const preset = useBlockchainPreset()

  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          <IsometricBlockchain {...preset} />
        </ThreeCanvas>
      </div>

      {/* Your content */}
    </section>
  )
}

/**
 * Example 6: Theme-Based Preset Selection
 */
import { useTheme } from 'next-themes'

export function ThemeBasedPresetExample() {
  const { theme } = useTheme()

  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 to-blue-950">
        <ThreeCanvas>
          <IsometricBlockchain
            {...BLOCKCHAIN_PRESETS.professional}
            // Adjust glow based on theme
            glowIntensity={theme === 'dark' ? 2 : 1}
          />
        </ThreeCanvas>
      </div>

      {/* Your content */}
    </section>
  )
}

/**
 * Example 7: Time-Based Animation
 */
export function TimeBasedExample() {
  const [hour, setHour] = useState(new Date().getHours())

  useEffect(() => {
    const interval = setInterval(() => {
      setHour(new Date().getHours())
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  // More energetic during work hours, minimal during night
  const isWorkHours = hour >= 9 && hour < 18
  const preset = isWorkHours ? BLOCKCHAIN_PRESETS.energetic : BLOCKCHAIN_PRESETS.minimal

  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          <IsometricBlockchain {...preset} />
        </ThreeCanvas>
      </div>

      {/* Your content */}
    </section>
  )
}

/**
 * Example 8: Interactive Preset Switcher (for demo/testing)
 */
export function InteractivePresetDemo() {
  const [selectedPreset, setSelectedPreset] = useState<keyof typeof BLOCKCHAIN_PRESETS>('balanced')

  return (
    <div className="relative h-screen">
      {/* 3D Scene */}
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          <IsometricBlockchain {...BLOCKCHAIN_PRESETS[selectedPreset]} />
        </ThreeCanvas>
      </div>

      {/* Preset Switcher UI */}
      <div className="absolute top-4 right-4 z-10 bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-lg p-4">
        <h3 className="text-white font-semibold mb-2 text-sm">Preset</h3>
        <div className="flex flex-col gap-2">
          {(Object.keys(BLOCKCHAIN_PRESETS) as Array<keyof typeof BLOCKCHAIN_PRESETS>).map((preset) => (
            <button
              key={preset}
              onClick={() => setSelectedPreset(preset)}
              className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                selectedPreset === preset
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {preset.charAt(0).toUpperCase() + preset.slice(1)}
            </button>
          ))}
        </div>

        {/* Show current settings */}
        <div className="mt-4 pt-4 border-t border-slate-700">
          <h4 className="text-xs text-slate-400 mb-2">Current Settings:</h4>
          <div className="text-xs text-slate-300 space-y-1 font-mono">
            <div>Nodes: {BLOCKCHAIN_PRESETS[selectedPreset].nodeCount}</div>
            <div>Speed: {BLOCKCHAIN_PRESETS[selectedPreset].animationSpeed}x</div>
            <div>Glow: {BLOCKCHAIN_PRESETS[selectedPreset].glowIntensity}</div>
            <div>Grid: {BLOCKCHAIN_PRESETS[selectedPreset].showGrid ? 'On' : 'Off'}</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <h1 className="text-6xl font-bold text-white">Preset Demo</h1>
      </div>
    </div>
  )
}
