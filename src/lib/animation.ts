import { Variants } from 'framer-motion'

// Page transitions
export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4
    }
  }
}

// Container animations
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

export const fadeInUp: Variants = {
  initial: {
    opacity: 0,
    y: 60
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
}

export const fadeInDown: Variants = {
  initial: {
    opacity: 0,
    y: -60
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
}

export const fadeInLeft: Variants = {
  initial: {
    opacity: 0,
    x: -60
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
}

export const fadeInRight: Variants = {
  initial: {
    opacity: 0,
    x: 60
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
}

export const scaleIn: Variants = {
  initial: {
    opacity: 0,
    scale: 0.8
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
}

export const slideIn: Variants = {
  initial: {
    x: '-100%'
  },
  animate: {
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  },
  exit: {
    x: '100%',
    transition: {
      duration: 0.4
    }
  }
}

// Text animations
export const textReveal: Variants = {
  initial: {
    y: '100%'
  },
  animate: {
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
}

export const letterAnimation: Variants = {
  initial: {
    opacity: 0,
    y: 50
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4
    }
  }
}

// Hover animations
export const hoverScale: Variants = {
  initial: {
    scale: 1
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: 'easeInOut'
    }
  },
  tap: {
    scale: 0.95
  }
}

export const hoverGlow: Variants = {
  initial: {
    boxShadow: '0 0 0 rgba(0, 255, 136, 0)'
  },
  hover: {
    boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)',
    transition: {
      duration: 0.3
    }
  }
}

// Loading animations
export const spin: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }
  }
}

export const pulse: Variants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.7, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Floating animation
export const floating: Variants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Typing animation
export const typewriter = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

export const letter = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 }
}

// Advanced 2026 Animation Variants

// Character-by-character text reveal with spring physics
export const charRevealContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.2
    }
  }
}

export const charReveal: Variants = {
  initial: {
    opacity: 0,
    y: 50,
    rotateX: -90
  },
  animate: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 100,
      duration: 0.6
    }
  }
}

// Magnetic hover effect
export const magneticHover: Variants = {
  initial: {
    scale: 1,
    x: 0,
    y: 0
  },
  hover: {
    scale: 1.05,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10
    }
  }
}

// Parallax scroll effect
export const parallaxSlow: Variants = {
  initial: {
    y: 0
  },
  animate: (custom: number) => ({
    y: custom * -50,
    transition: {
      type: 'spring',
      stiffness: 50,
      damping: 20
    }
  })
}

export const parallaxFast: Variants = {
  initial: {
    y: 0
  },
  animate: (custom: number) => ({
    y: custom * -100,
    transition: {
      type: 'spring',
      stiffness: 50,
      damping: 20
    }
  })
}

// Elastic spring animation
export const elasticScale: Variants = {
  initial: {
    scale: 0,
    opacity: 0
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 8,
      stiffness: 100,
      restDelta: 0.001
    }
  }
}

// Text gradient animation
export const gradientText: Variants = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'linear'
    }
  }
}

// Morphing shapes
export const morphing: Variants = {
  animate: {
    borderRadius: ['20% 80% 30% 70%', '70% 30% 80% 20%', '20% 80% 30% 70%'],
    rotate: [0, 180, 360],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Advanced stagger with scale and rotation
export const advancedStagger: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3
    }
  }
}

export const advancedChild: Variants = {
  initial: {
    opacity: 0,
    scale: 0.8,
    y: 40,
    rotateY: -30
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateY: 0,
    transition: {
      type: 'spring',
      damping: 15,
      stiffness: 100
    }
  }
}

// Scroll progress indicator
export const scrollProgress: Variants = {
  initial: {
    scaleX: 0
  },
  animate: {
    scaleX: 1,
    transition: {
      duration: 1,
      ease: 'easeOut'
    }
  }
}

// Glitch effect
export const glitch: Variants = {
  animate: {
    x: [-2, 2, -2, 2, 0],
    y: [2, -2, 2, -2, 0],
    skewX: [-2, 2, -2, 2, 0],
    transition: {
      duration: 0.3,
      repeat: Infinity,
      repeatDelay: 3
    }
  }
}

// 3D rotation with perspective
export const rotate3D: Variants = {
  initial: {
    rotateY: -30,
    opacity: 0
  },
  animate: {
    rotateY: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 100
    }
  }
}