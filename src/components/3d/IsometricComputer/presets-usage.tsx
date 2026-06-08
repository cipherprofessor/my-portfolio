'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import IsometricComputer from './IsometricComputer'
import { COMPUTER_PRESETS, getResponsivePreset, createCustomPreset } from './presets'
import { useState, useEffect } from 'react'

/**
 * Examples showing how to use presets with the IsometricComputer component
 */

// Example 1: Using a preset directly
export function PresetExample() {
  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer {...COMPUTER_PRESETS.energetic} />
      </ThreeCanvas>
    </div>
  )
}

// Example 2: Responsive preset selection
export function ResponsivePresetExample() {
  const [preset, setPreset] = useState(COMPUTER_PRESETS.default)

  useEffect(() => {
    function handleResize() {
      setPreset(getResponsivePreset(window.innerWidth))
    }

    handleResize() // Initial call
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer {...preset} />
      </ThreeCanvas>
    </div>
  )
}

// Example 3: Custom preset with overrides
export function CustomPresetExample() {
  const customPreset = createCustomPreset('energetic', {
    floatingObjectCount: 20,
    screenGlowIntensity: 3,
  })

  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer {...customPreset} />
      </ThreeCanvas>
    </div>
  )
}

// Example 4: Preset switcher (interactive demo)
export function PresetSwitcherDemo() {
  const [presetName, setPresetName] = useState<keyof typeof COMPUTER_PRESETS>('default')

  const presetOptions = Object.keys(COMPUTER_PRESETS) as Array<keyof typeof COMPUTER_PRESETS>

  return (
    <div className="relative w-full h-screen">
      {/* 3D Scene */}
      <ThreeCanvas>
        <IsometricComputer {...COMPUTER_PRESETS[presetName]} />
      </ThreeCanvas>

      {/* Preset Selector UI */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
        <h3 className="font-semibold text-gray-900 mb-3">Choose Preset:</h3>
        <div className="flex flex-col gap-2">
          {presetOptions.map((option) => (
            <button
              key={option}
              onClick={() => setPresetName(option)}
              className={`px-4 py-2 rounded-md text-left transition-colors ${
                presetName === option
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Info Panel */}
      <div className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
        <h4 className="font-semibold text-gray-900 mb-2">
          Current: {presetName}
        </h4>
        <div className="text-sm text-gray-600 space-y-1">
          <p>Speed: {COMPUTER_PRESETS[presetName].animationSpeed}</p>
          <p>Glow: {COMPUTER_PRESETS[presetName].screenGlowIntensity}</p>
          <p>Objects: {COMPUTER_PRESETS[presetName].floatingObjectCount}</p>
          <p>
            Show Objects: {COMPUTER_PRESETS[presetName].showFloatingObjects ? 'Yes' : 'No'}
          </p>
        </div>
      </div>
    </div>
  )
}

// Example 5: Multiple scenes with different presets
export function MultiSceneExample() {
  return (
    <div className="min-h-screen space-y-0">
      {/* Hero Section - Energetic */}
      <section className="w-full h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
        <ThreeCanvas>
          <IsometricComputer {...COMPUTER_PRESETS.hero} />
        </ThreeCanvas>
      </section>

      {/* About Section - Calm */}
      <section className="w-full h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        <ThreeCanvas>
          <IsometricComputer {...COMPUTER_PRESETS.calm} />
        </ThreeCanvas>
      </section>

      {/* Work Section - Focus */}
      <section className="w-full h-screen bg-gradient-to-br from-yellow-50 to-amber-50">
        <ThreeCanvas>
          <IsometricComputer {...COMPUTER_PRESETS.focus} />
        </ThreeCanvas>
      </section>
    </div>
  )
}

// Example 6: Performance-optimized based on device capabilities
export function PerformanceOptimizedExample() {
  const [preset, setPreset] = useState(COMPUTER_PRESETS.default)

  useEffect(() => {
    // Check device capabilities
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4

    if (isMobile || isLowEndDevice) {
      setPreset(COMPUTER_PRESETS.mobile)
    } else {
      setPreset(getResponsivePreset(window.innerWidth))
    }
  }, [])

  return (
    <div className="w-full h-screen">
      <ThreeCanvas performanceMode={preset === COMPUTER_PRESETS.mobile ? 'low' : 'auto'}>
        <IsometricComputer {...preset} />
      </ThreeCanvas>
    </div>
  )
}

// Example 7: Time-based preset switching
export function TimeBasedPresetExample() {
  const [presetName, setPresetName] = useState<keyof typeof COMPUTER_PRESETS>('calm')

  useEffect(() => {
    // Switch between calm and energetic every 10 seconds
    const interval = setInterval(() => {
      setPresetName((prev) => (prev === 'calm' ? 'energetic' : 'calm'))
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer {...COMPUTER_PRESETS[presetName]} />
      </ThreeCanvas>
    </div>
  )
}

/**
 * Quick Reference for Presets:
 *
 * COMPUTER_PRESETS.default      - Balanced, general purpose
 * COMPUTER_PRESETS.energetic    - Fast, lots of objects
 * COMPUTER_PRESETS.calm         - Slow, gentle
 * COMPUTER_PRESETS.minimal      - No floating objects
 * COMPUTER_PRESETS.playful      - Maximum energy
 * COMPUTER_PRESETS.subtle       - Very gentle
 * COMPUTER_PRESETS.mobile       - Performance-optimized
 * COMPUTER_PRESETS.hero         - Hero section optimized
 * COMPUTER_PRESETS.focus        - Bright screen, no objects
 * COMPUTER_PRESETS.ambient      - Background decoration
 */
