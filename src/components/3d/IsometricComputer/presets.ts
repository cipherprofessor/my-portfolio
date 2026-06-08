import { IsometricComputerProps } from './types'

/**
 * Preset configurations for the IsometricComputer component
 *
 * These presets provide ready-to-use configurations for common use cases.
 * Import and spread the preset directly into the component props.
 *
 * Example usage:
 * ```tsx
 * <IsometricComputer {...COMPUTER_PRESETS.energetic} />
 * ```
 */

export const COMPUTER_PRESETS: Record<string, IsometricComputerProps> = {
  /**
   * Default preset - Balanced animations and effects
   * Good for: General purpose, hero sections
   */
  default: {
    animationSpeed: 1,
    screenGlowIntensity: 1.5,
    showFloatingObjects: true,
    floatingObjectCount: 8,
  },

  /**
   * Energetic preset - Fast animations, more objects
   * Good for: Creative agency sites, portfolio hero sections
   */
  energetic: {
    animationSpeed: 1.5,
    screenGlowIntensity: 2,
    showFloatingObjects: true,
    floatingObjectCount: 12,
  },

  /**
   * Calm preset - Slow, gentle animations
   * Good for: Professional sites, about pages
   */
  calm: {
    animationSpeed: 0.6,
    screenGlowIntensity: 1.2,
    showFloatingObjects: true,
    floatingObjectCount: 6,
  },

  /**
   * Minimal preset - Clean, no decorations
   * Good for: Corporate sites, when you want focus on the computer
   */
  minimal: {
    animationSpeed: 0.8,
    screenGlowIntensity: 1,
    showFloatingObjects: false,
    floatingObjectCount: 0,
  },

  /**
   * Playful preset - Maximum fun and energy
   * Good for: Kids' sites, game portfolios, creative showcases
   */
  playful: {
    animationSpeed: 2,
    screenGlowIntensity: 2.5,
    showFloatingObjects: true,
    floatingObjectCount: 15,
  },

  /**
   * Subtle preset - Very gentle, almost static
   * Good for: Text-heavy pages, blogs, documentation
   */
  subtle: {
    animationSpeed: 0.4,
    screenGlowIntensity: 0.8,
    showFloatingObjects: true,
    floatingObjectCount: 4,
  },

  /**
   * Mobile-optimized preset - Performance-first
   * Good for: Mobile devices, low-end hardware
   */
  mobile: {
    animationSpeed: 0.5,
    screenGlowIntensity: 1,
    showFloatingObjects: false,
    floatingObjectCount: 0,
  },

  /**
   * Hero preset - Optimized for hero sections
   * Good for: Landing pages, main hero sections
   */
  hero: {
    animationSpeed: 1.2,
    screenGlowIntensity: 1.8,
    showFloatingObjects: true,
    floatingObjectCount: 10,
  },

  /**
   * Focus preset - Draw attention to the screen
   * Good for: Product demos, showcasing work
   */
  focus: {
    animationSpeed: 0.7,
    screenGlowIntensity: 2.5,
    showFloatingObjects: false,
    floatingObjectCount: 0,
  },

  /**
   * Ambient preset - Background decoration
   * Good for: Page backgrounds, ambient scenes
   */
  ambient: {
    animationSpeed: 0.5,
    screenGlowIntensity: 1,
    showFloatingObjects: true,
    floatingObjectCount: 8,
  },
}

/**
 * Color scheme variations
 * While the component uses fixed colors, these configurations
 * can be used as reference or for future color customization
 */
export const COLOR_SCHEMES = {
  pixelRise: {
    primary: '#FF6B35',
    secondary: '#FFB84D',
    accent: '#FDE4A6',
    screen: '#7dd3fc',
  },
  sunset: {
    primary: '#f97316',
    secondary: '#fb923c',
    accent: '#fed7aa',
    screen: '#93c5fd',
  },
  warm: {
    primary: '#dc2626',
    secondary: '#f59e0b',
    accent: '#fef3c7',
    screen: '#bfdbfe',
  },
} as const

/**
 * Responsive preset selector helper
 * Automatically selects the best preset based on screen size
 */
export function getResponsivePreset(screenWidth: number): IsometricComputerProps {
  if (screenWidth < 640) {
    // Mobile
    return COMPUTER_PRESETS.mobile
  } else if (screenWidth < 1024) {
    // Tablet
    return COMPUTER_PRESETS.calm
  } else if (screenWidth < 1440) {
    // Desktop
    return COMPUTER_PRESETS.default
  } else {
    // Large desktop
    return COMPUTER_PRESETS.energetic
  }
}

/**
 * Custom preset builder
 * Create a custom preset by merging with a base preset
 */
export function createCustomPreset(
  basePreset: keyof typeof COMPUTER_PRESETS,
  overrides: Partial<IsometricComputerProps>
): IsometricComputerProps {
  return {
    ...COMPUTER_PRESETS[basePreset],
    ...overrides,
  }
}

/**
 * Example usage of custom preset builder:
 *
 * ```tsx
 * const myPreset = createCustomPreset('energetic', {
 *   floatingObjectCount: 20,
 *   screenGlowIntensity: 3
 * })
 *
 * <IsometricComputer {...myPreset} />
 * ```
 */
