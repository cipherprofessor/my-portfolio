'use client'

import { motion } from 'framer-motion'
import Header from '@/components/layout/Header/Header'
import Hero from '@/components/sections/Hero/Hero'

import Contact from '@/components/sections/Contact/Contact'

import FloatingElements from '@/components/3d/FloatingElements/FloatingElements'
import { pageTransition, staggerContainer } from '@/lib/animation'
import Footer from '@/components/layout/Footer/Footer'
import About from '@/components/sections/About/About'
import Projects from '@/components/sections/Projects/Projects'


export default function HomePage() {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <FloatingElements />
      <Header />
      
      <motion.main variants={staggerContainer}>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </motion.main>
      
      <Footer />
    </motion.div>
  )
}