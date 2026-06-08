'use client'

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/animation'
import IsometricTechScene from './IsometricTechScene'
import { techStackData } from '@/data/techStack'

/**
 * TechStack - Isometric 3D visualization of tech stack
 *
 * Features:
 * - Isometric platforms for each tech category
 * - Interactive 3D scene with React Three Fiber
 * - Glowing connection lines between related platforms
 * - Hover effects and smooth animations
 * - Responsive and performant
 */
export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="section-padding relative overflow-hidden bg-bg-primary transition-colors duration-300"
    >
      <div className="container-ctf">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-display uppercase">
              <span className="text-gradient-cyber">Tech Stack</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg transition-colors duration-300">
              An isometric view of the technologies and frameworks I work with
              across the full development spectrum
            </p>
          </motion.div>

          {/* 3D Isometric Scene */}
          <motion.div variants={fadeInUp} className="relative">
            <div className="w-full h-[600px] md:h-[700px] lg:h-[800px] rounded-lg overflow-hidden border border-border-default bg-bg-surface/50 transition-all duration-300">
              <IsometricTechScene data={techStackData} />
            </div>

            {/* Legend */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              {techStackData.categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-border-default bg-bg-surface/50 transition-all duration-300 hover:border-border-hover"
                >
                  <div
                    className="w-3 h-3 rounded-full shadow-sm"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm text-text-secondary">{category.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Instructions */}
          <motion.div
            variants={fadeInUp}
            className="text-center text-text-tertiary text-sm transition-colors duration-300"
          >
            <p>
              Hover over platforms to highlight • Click to explore technologies
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
