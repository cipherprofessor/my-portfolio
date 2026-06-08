/**
 * Example: Using IsometricBlockchain in Hero Section
 *
 * This file demonstrates how to integrate the IsometricBlockchain
 * component into your hero section.
 */

'use client'

import ThreeCanvas from '@/components/3d/ThreeCanvas'
import IsometricBlockchain from '@/components/3d/IsometricBlockchain'

/**
 * Example 1: Basic Hero Section with Isometric Blockchain
 */
export function BasicHeroExample() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950">
        <ThreeCanvas performanceMode="auto">
          <IsometricBlockchain />
        </ThreeCanvas>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="text-6xl font-bold text-white mb-6">
            Blockchain Developer
          </h1>
          <p className="text-xl text-cyan-300">
            Building the decentralized future
          </p>
        </div>
      </div>
    </section>
  )
}

/**
 * Example 2: Hero with Overlay Gradient (Better Text Contrast)
 */
export function HeroWithOverlayExample() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas performanceMode="high">
          <IsometricBlockchain
            nodeCount={7}
            animationSpeed={1.2}
            glowIntensity={2}
            showGrid={true}
          />
        </ThreeCanvas>
      </div>

      {/* Gradient Overlay for Better Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/90 -z-5" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-5xl">
          <div className="inline-block mb-4 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
            <span className="text-cyan-400 text-sm font-mono">Web3 Developer</span>
          </div>

          <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
            Building Decentralized
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Solutions
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl">
            Smart contracts, DeFi protocols, and full-stack blockchain applications
          </p>

          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors">
              View Projects
            </button>
            <button className="px-8 py-3 border border-cyan-500/50 hover:border-cyan-500 text-cyan-400 rounded-lg font-semibold transition-colors">
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-cyan-400/60 animate-bounce">
          <span className="text-xs font-mono">Scroll</span>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}

/**
 * Example 3: Minimal/Corporate Style
 */
export function MinimalHeroExample() {
  return (
    <section className="relative h-screen overflow-hidden bg-slate-950">
      {/* 3D Background - Subtle */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <ThreeCanvas performanceMode="auto">
          <IsometricBlockchain
            nodeCount={5}
            animationSpeed={0.6}
            glowIntensity={1}
            showGrid={false}
          />
        </ThreeCanvas>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center px-8 max-w-7xl mx-auto">
        <div>
          <p className="text-cyan-400 font-mono text-sm mb-4">$ whoami</p>
          <h1 className="text-6xl font-bold text-white mb-6">
            Senior Blockchain
            <br />
            Architect
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mb-8">
            Specializing in Ethereum, Solidity, and decentralized systems.
            Building secure and scalable Web3 infrastructure.
          </p>
          <div className="flex gap-6 text-sm text-slate-500 font-mono">
            <div>
              <span className="text-cyan-400">10+</span> Projects
            </div>
            <div>
              <span className="text-cyan-400">5+</span> Years
            </div>
            <div>
              <span className="text-cyan-400">15+</span> Technologies
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Example 4: Integrating with Existing Hero Component
 *
 * If you already have a Hero component in src/components/sections/Hero/Hero.tsx,
 * you can modify it like this:
 */
export function ExistingHeroIntegration() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Replace or add alongside existing background */}
      <div className="absolute inset-0 -z-10">
        <ThreeCanvas>
          <IsometricBlockchain
            nodeCount={7}
            animationSpeed={1}
            glowIntensity={1.5}
            showGrid={true}
          />
        </ThreeCanvas>
      </div>

      {/* Keep your existing content */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Your existing hero content here */}
      </div>
    </section>
  )
}

/**
 * Example 5: With Framer Motion Animations
 */
import { motion } from 'framer-motion'

export function AnimatedHeroExample() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-blue-950 to-purple-950">
        <ThreeCanvas>
          <IsometricBlockchain />
        </ThreeCanvas>
      </div>

      {/* Animated Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6"
          >
            <h1 className="text-7xl font-bold text-white mb-4">
              Decentralized
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                Innovation
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl text-cyan-300 mb-8"
          >
            Smart contracts, DApps, and Web3 infrastructure
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex gap-4 justify-center"
          >
            <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-all hover:scale-105">
              Explore Projects
            </button>
            <button className="px-8 py-3 border border-cyan-500/50 hover:border-cyan-500 text-cyan-400 rounded-lg font-semibold transition-all hover:scale-105">
              Get in Touch
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Example 6: Performance Optimized for Mobile
 */
export function PerformanceOptimizedExample() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* 3D Background - Lower settings for mobile */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 to-blue-950">
        <ThreeCanvas performanceMode="auto"> {/* 'auto' detects device capabilities */}
          <IsometricBlockchain
            nodeCount={5}              // Fewer nodes for mobile
            animationSpeed={0.8}       // Slightly slower for smoothness
            glowIntensity={1.2}        // Lower intensity
            showGrid={false}           // Disable grid on mobile for performance
          />
        </ThreeCanvas>
      </div>

      {/* Responsive Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6">
            Blockchain Developer
          </h1>
          <p className="text-base md:text-xl text-cyan-300">
            Building the decentralized future
          </p>
        </div>
      </div>
    </section>
  )
}
