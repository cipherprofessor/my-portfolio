'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import ProgressBar from '@/components/ui/ProgressBar/ProgressBar'

interface SkillCardProps {
  name: string
  category: string
  proficiency: number
  yearsOfExperience: number
  description?: string
  keyAchievements?: string[]
  relatedProjectsCount?: number
  certifications?: string[]
  color?: string
}

export default function SkillCard({
  name,
  category,
  proficiency,
  yearsOfExperience,
  description,
  keyAchievements,
  relatedProjectsCount,
  certifications,
  color = '#00ff41',
}: SkillCardProps) {
  const [showDetail, setShowDetail] = useState(false)

  const proficiencyPercentage = (proficiency / 5) * 100

  const getProficiencyLabel = (level: number) => {
    const labels = ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master']
    return labels[level]
  }

  return (
    <>
      <motion.div
        className="card-ctf group cursor-pointer p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ctf-primary/50"
        onClick={() => setShowDetail(true)}
        whileHover={{ scale: 1.02 }}
      >
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="mb-1 font-display text-lg text-fg group-hover:text-ctf-primary transition-colors">
              {name}
            </h3>
            <p className="text-xs uppercase text-fg-subtle">{category}</p>
          </div>
          <span className="rounded bg-ctf-primary/20 px-2 py-1 text-xs font-bold text-ctf-primary">
            {yearsOfExperience}y
          </span>
        </div>

        {/* Proficiency */}
        <div className="mb-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-fg-subtle">{getProficiencyLabel(proficiency)}</span>
            <span className="text-ctf-primary">{proficiency}/5</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all ${
                  i < proficiency ? 'bg-ctf-primary' : 'bg-dark-elevated'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Related Projects Badge */}
        {relatedProjectsCount && relatedProjectsCount > 0 && (
          <div className="text-xs text-fg-muted">
            Used in <span className="text-ctf-secondary">{relatedProjectsCount} projects</span>
          </div>
        )}

        {/* Certifications Badge */}
        {certifications && certifications.length > 0 && (
          <div className="mt-2 inline-flex items-center gap-1 rounded bg-amber-500/20 px-2 py-1 text-xs text-amber-400">
            <span>🏆</span>
            <span>Certified</span>
          </div>
        )}

        {/* Click to expand hint */}
        <div className="mt-3 text-xs text-ctf-secondary opacity-0 group-hover:opacity-100 transition-opacity">
          Click for details →
        </div>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {showDetail && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetail(false)}
          >
            <motion.div
              className="card-ctf relative max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDetail(false)}
                className="absolute right-4 top-4 rounded-lg p-2 transition-colors hover:bg-ctf-primary/20"
              >
                <X className="text-fg" size={24} />
              </button>

              {/* Content */}
              <div className="mb-4">
                <h2 className="mb-2 font-display text-2xl text-ctf-primary">{name}</h2>
                <p className="text-sm uppercase text-fg-subtle">{category}</p>
              </div>

              {/* Stats Grid */}
              <div className="mb-6 grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-ctf-primary/20 bg-ctf-primary/5 p-4">
                  <p className="mb-1 text-xs uppercase text-fg-subtle">Proficiency</p>
                  <p className="font-display text-2xl text-ctf-primary">
                    {getProficiencyLabel(proficiency)}
                  </p>
                  <ProgressBar progress={proficiencyPercentage} showPercentage={false} size="sm" className="mt-2" />
                </div>
                <div className="rounded-lg border border-ctf-secondary/20 bg-ctf-secondary/5 p-4">
                  <p className="mb-1 text-xs uppercase text-fg-subtle">Experience</p>
                  <p className="font-display text-2xl text-ctf-secondary">
                    {yearsOfExperience} years
                  </p>
                </div>
              </div>

              {/* Description */}
              {description && (
                <div className="mb-6">
                  <h3 className="mb-2 font-display text-lg text-fg">About</h3>
                  <p className="text-fg-muted">{description}</p>
                </div>
              )}

              {/* Key Achievements */}
              {keyAchievements && keyAchievements.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-3 font-display text-lg text-fg">Key Achievements</h3>
                  <ul className="space-y-2">
                    {keyAchievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-ctf-primary">✓</span>
                        <span className="text-fg-muted">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Certifications */}
              {certifications && certifications.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-3 font-display text-lg text-fg">Certifications</h3>
                  <div className="space-y-2">
                    {certifications.map((cert, i) => (
                      <div key={i} className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                        <span>🏆</span>
                        <span className="text-sm text-amber-400">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Projects */}
              {relatedProjectsCount && relatedProjectsCount > 0 && (
                <div className="rounded-lg border border-ctf-secondary/20 bg-ctf-secondary/5 p-4">
                  <p className="text-sm text-fg-muted">
                    Used in <span className="font-bold text-ctf-secondary">{relatedProjectsCount}</span> production projects
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
