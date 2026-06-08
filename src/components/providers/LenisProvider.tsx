'use client'

import { ReactNode, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'

interface LenisProviderProps {
  children: ReactNode
}

/**
 * LenisProvider - Smooth scrolling provider for the entire application
 *
 * Features:
 * - Buttery smooth scroll with customizable easing
 * - Optimized for performance with RAF (requestAnimationFrame)
 * - Auto-resets scroll position on route changes
 * - Configurable scroll behavior
 *
 * @see https://github.com/studio-freight/lenis
 */
export default function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    // Initialize Lenis with CyberFort CTF optimized settings
    const lenis = new Lenis({
      duration: 1.2,              // Scroll animation duration (smooth but not sluggish)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing function
      orientation: 'vertical',     // Vertical scrolling only
      gestureOrientation: 'vertical', // Gesture orientation
      smoothWheel: true,          // Enable smooth scrolling for mouse wheel
      wheelMultiplier: 1,         // Mouse wheel sensitivity
      smoothTouch: false,         // Disable smooth touch (better for mobile performance)
      touchMultiplier: 2,         // Touch scroll sensitivity
      infinite: false,            // Disable infinite scroll
    })

    lenisRef.current = lenis

    // Animation loop using requestAnimationFrame
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Cleanup on unmount
    return () => {
      lenis.destroy()
    }
  }, [])

  // Reset scroll position on route change
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  return <>{children}</>
}
