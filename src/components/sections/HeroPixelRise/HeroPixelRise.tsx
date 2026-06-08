'use client'

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useState, useRef, MouseEvent } from 'react'
import Button from '@/components/ui/Button/Button'
import TextReveal from '@/components/ui/TextReveal/TextReveal'
import ScrollProgress from '@/components/ui/ScrollProgress/ScrollProgress'
import styles from './HeroPixelRise.module.scss'
import {
  advancedStagger,
  advancedChild,
  elasticScale,
  charRevealContainer,
  charReveal,
  magneticHover
} from '@/lib/animation'

export default function HeroPixelRise() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  })

  // Parallax effects for floating objects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150])

  // Magnetic button effect
  const magneticX = useMotionValue(0)
  const magneticY = useMotionValue(0)
  const springX = useSpring(magneticX, { stiffness: 150, damping: 15 })
  const springY = useSpring(magneticY, { stiffness: 150, damping: 15 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    magneticX.set(x * 0.2)
    magneticY.set(y * 0.2)
  }

  const handleMouseLeave = () => {
    magneticX.set(0)
    magneticY.set(0)
  }

  const scrollToNext = () => {
    const nextSection = document.querySelector('#about')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <ScrollProgress />
      <section id="home" className={styles.hero} ref={sectionRef}>
        <div className={styles.container}>
          <motion.div
            className={styles.content}
            variants={advancedStagger}
            initial="initial"
            animate="animate"
          >
            {/* Left Section */}
            <motion.div className={styles.leftSection} variants={advancedChild}>
              <motion.div
                className={styles.counter}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 100 }}
              >
                [1/4]
              </motion.div>

              <div className={styles.headingWrapper}>
                <TextReveal
                  text={`MOHSIN\nMANZOOR\nBHAT`}
                  className={styles.heading}
                  delay={0.3}
                  staggerDelay={0.04}
                />
              </div>

              <motion.div
                className={styles.titleWrapper}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <div className={styles.gradientTitle}>
                  Full-Stack Developer & Blockchain Architect
                </div>
              </motion.div>

              <motion.p
                className={styles.subtext}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
              >
                Architecting the decentralized future with Web3 technologies, smart contracts,
                and cutting-edge DeFi solutions. Transforming complex blockchain challenges
                into elegant, scalable applications.
              </motion.p>

              <motion.div
                className={styles.actions}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.6 }}
              >
                <motion.div
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{ x: springX, y: springY }}
                >
                  <Button variant="primary" size="large" className={styles.primaryBtn}>
                    View Projects
                  </Button>
                </motion.div>
                <Button variant="ghost" size="large" className={styles.secondaryBtn}>
                  Contact Me
                </Button>
              </motion.div>
            </motion.div>

          {/* Center Section - 3D Isometric Computer */}
          <motion.div className={styles.centerSection} variants={advancedChild}>
            <motion.div
              className={styles.isometricWrapper}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.8,
                type: 'spring',
                damping: 10,
                stiffness: 80
              }}
            >
              {/* Main Computer Monitor */}
              <motion.div
                className={styles.computer}
                whileHover={{ scale: 1.05, rotateY: -25 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={styles.monitor}>
                  <div className={styles.screen}>
                    <div className={styles.screenContent}>
                      <motion.div
                        className={styles.pixel}
                        animate={{
                          opacity: [0.4, 1, 0.4],
                          scale: [1, 1.3, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      ></motion.div>
                      <motion.div
                        className={styles.pixel}
                        animate={{
                          opacity: [0.4, 1, 0.4],
                          scale: [1, 1.3, 1]
                        }}
                        transition={{
                          duration: 2,
                          delay: 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      ></motion.div>
                      <motion.div
                        className={styles.pixel}
                        animate={{
                          opacity: [0.4, 1, 0.4],
                          scale: [1, 1.3, 1]
                        }}
                        transition={{
                          duration: 2,
                          delay: 0.6,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      ></motion.div>
                    </div>
                  </div>
                  <div className={styles.monitorBase}></div>
                </div>
                <div className={styles.stand}></div>
                <div className={styles.base}></div>
              </motion.div>

              {/* Floating 3D Objects with Parallax */}
              <motion.div
                className={`${styles.floatingObject} ${styles.cube1}`}
                style={{ y: y1 }}
                animate={{
                  y: [-10, 10, -10],
                  rotate: [0, 360],
                  rotateY: [0, 360]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                whileHover={{
                  scale: 1.2,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
              >
                <div className={styles.cube}>
                  <div className={styles.cubeFace}></div>
                </div>
              </motion.div>

              <motion.div
                className={`${styles.floatingObject} ${styles.sphere1}`}
                style={{ y: y2 }}
                animate={{
                  y: [10, -10],
                  x: [-5, 5],
                  scale: [1, 1.1]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatType: 'reverse'
                }}
                whileHover={{
                  scale: 1.3,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
              >
                <div className={styles.sphere}></div>
              </motion.div>

              <motion.div
                className={`${styles.floatingObject} ${styles.pyramid1}`}
                style={{ y: y3 }}
                animate={{
                  y: [-15, 15],
                  rotate: [0, -360],
                  rotateZ: [0, 360]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatType: 'reverse'
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 45,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
              >
                <div className={styles.pyramid}></div>
              </motion.div>

              <motion.div
                className={`${styles.floatingObject} ${styles.cube2}`}
                style={{ y: y1 }}
                animate={{
                  y: [15, -15],
                  rotate: [0, 360],
                  rotateX: [0, 360]
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatType: 'reverse'
                }}
                whileHover={{
                  scale: 1.2,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
              >
                <div className={styles.cube}>
                  <div className={styles.cubeFace}></div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Section - Stats */}
          <motion.div className={styles.rightSection} variants={advancedChild}>
            <motion.div
              className={styles.stats}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 1.8,
                type: 'spring',
                damping: 12,
                stiffness: 100
              }}
            >
              <motion.div
                className={styles.statNumber}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 2,
                  type: 'spring',
                  damping: 8,
                  stiffness: 100
                }}
              >
                50+
              </motion.div>
              <motion.div
                className={styles.statLabel}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.2, duration: 0.6 }}
              >
                PROJECTS
              </motion.div>
              <motion.p
                className={styles.statDescription}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.4, duration: 0.6 }}
              >
                Successfully delivered blockchain and Web3 applications with proven impact
              </motion.p>
            </motion.div>

            <motion.div
              className={styles.stats}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 2,
                type: 'spring',
                damping: 12,
                stiffness: 100
              }}
            >
              <motion.div
                className={styles.statNumber}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 2.2,
                  type: 'spring',
                  damping: 8,
                  stiffness: 100
                }}
              >
                15+
              </motion.div>
              <motion.div
                className={styles.statLabel}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.4, duration: 0.6 }}
              >
                TECHNOLOGIES
              </motion.div>
              <motion.p
                className={styles.statDescription}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.6, duration: 0.6 }}
              >
                Mastered modern tech stack including Solidity, React, Node.js, and more
              </motion.p>
            </motion.div>

            <motion.div
              className={styles.stats}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 2.2,
                type: 'spring',
                damping: 12,
                stiffness: 100
              }}
            >
              <motion.div
                className={styles.statNumber}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 2.4,
                  type: 'spring',
                  damping: 8,
                  stiffness: 100
                }}
              >
                5+
              </motion.div>
              <motion.div
                className={styles.statLabel}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.6, duration: 0.6 }}
              >
                YEARS EXP
              </motion.div>
              <motion.p
                className={styles.statDescription}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.8, duration: 0.6 }}
              >
                Building scalable solutions and architecting decentralized systems
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Large Text */}
        <motion.div
          className={styles.bottomText}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div
            className={styles.pixelRiseText}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear'
            }}
          >
            WEB3 DEV
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          className={styles.scrollIndicator}
          onClick={scrollToNext}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.6 }}
          whileHover={{
            scale: 1.15,
            y: 5,
            transition: { type: 'spring', stiffness: 400, damping: 10 }
          }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <ArrowDown size={24} />
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2, duration: 0.4 }}
          >
            Explore
          </motion.span>
        </motion.button>
      </div>
    </section>
    </>
  )
}
