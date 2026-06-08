'use client'

import HeroPixelRise from '@/components/sections/HeroPixelRise'
import Testimonials from '@/components/sections/Testimonials/Testimonials'
import TechStack from '@/components/sections/TechStack'
import { motion } from 'framer-motion'

export default function HomePage() {
  return (
    <main className="relative" style={{ position: 'relative' }}>
      {/* Hero Section - Home */}
      <div id="home">
        <HeroPixelRise />
      </div>

      {/* Tech Stack Section - Skills Preview */}
      <motion.div
        id="skills"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <TechStack />
      </motion.div>

      {/* Testimonials Section */}
      <motion.div
        id="testimonials"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Testimonials limit={3} featured={true} />
      </motion.div>
    </main>
  )
}