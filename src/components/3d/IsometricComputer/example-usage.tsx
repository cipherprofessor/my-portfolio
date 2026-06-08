'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas/ThreeCanvas'
import IsometricComputer from './IsometricComputer'

/**
 * Example usage of the IsometricComputer component
 *
 * This shows how to integrate the playful 3D isometric computer
 * into your Next.js page.
 */

// Example 1: Basic usage with default settings
export function BasicComputerExample() {
  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer />
      </ThreeCanvas>
    </div>
  )
}

// Example 2: Customized with props
export function CustomizedComputerExample() {
  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer
          animationSpeed={1.5}
          screenGlowIntensity={2}
          showFloatingObjects={true}
          floatingObjectCount={12}
        />
      </ThreeCanvas>
    </div>
  )
}

// Example 3: Without floating objects (cleaner look)
export function MinimalComputerExample() {
  return (
    <div className="w-full h-screen">
      <ThreeCanvas>
        <IsometricComputer
          showFloatingObjects={false}
          screenGlowIntensity={1.2}
        />
      </ThreeCanvas>
    </div>
  )
}

// Example 4: Hero section integration
export function HeroSectionWithComputer() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background 3D Scene */}
      <div className="absolute inset-0 z-0">
        <ThreeCanvas>
          <IsometricComputer
            animationSpeed={0.8}
            screenGlowIntensity={1.5}
            floatingObjectCount={10}
          />
        </ThreeCanvas>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">
            Creative Developer
          </h1>
          <p className="text-xl opacity-80">
            Building playful digital experiences
          </p>
        </div>
      </div>
    </section>
  )
}

// Example 5: Side-by-side with content
export function AboutSectionWithComputer() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
      {/* Content */}
      <div className="flex items-center justify-center p-12 bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-lg">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            About Me
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            I'm a creative developer who loves building playful,
            engaging digital experiences.
          </p>
          <p className="text-lg text-gray-700">
            My work combines technical expertise with a keen eye
            for design and animation.
          </p>
        </div>
      </div>

      {/* 3D Scene */}
      <div className="bg-gradient-to-br from-amber-100 to-orange-100">
        <ThreeCanvas>
          <IsometricComputer
            animationSpeed={1}
            floatingObjectCount={6}
          />
        </ThreeCanvas>
      </div>
    </section>
  )
}

// Example 6: Responsive usage with performance optimization
export function ResponsiveComputerExample() {
  // Detect screen size for performance optimization
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <div className="w-full h-screen">
      <ThreeCanvas performanceMode={isMobile ? 'low' : 'auto'}>
        <IsometricComputer
          animationSpeed={isMobile ? 0.5 : 1}
          screenGlowIntensity={isMobile ? 1 : 1.5}
          showFloatingObjects={!isMobile}
          floatingObjectCount={isMobile ? 4 : 8}
        />
      </ThreeCanvas>
    </div>
  )
}

/**
 * Usage notes:
 *
 * 1. Always wrap IsometricComputer in ThreeCanvas component
 * 2. Set appropriate container dimensions (w-full h-screen or fixed dimensions)
 * 3. Adjust animationSpeed for desired energy level (0.5 = calm, 1.5 = energetic)
 * 4. Use screenGlowIntensity to control the screen's light emission
 * 5. Toggle showFloatingObjects based on design needs
 * 6. Reduce floatingObjectCount on mobile for better performance
 *
 * Performance tips:
 * - Use performanceMode='low' on mobile devices
 * - Reduce floatingObjectCount for better FPS
 * - Consider disabling floating objects on low-end devices
 * - The component respects user's reduced motion preferences via ThreeCanvas
 */
