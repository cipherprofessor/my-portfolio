'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, AlertCircle, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Challenge {
  title: string
  description: string
  solution: string
  technologies: string[]
  outcome: string
}

interface TechnicalChallengeProps {
  challenge: Challenge
  index: number
}

export default function TechnicalChallenge({ challenge, index }: TechnicalChallengeProps) {
  const [isExpanded, setIsExpanded] = useState(index === 0) // First one expanded by default

  return (
    <div className="card-ctf overflow-hidden transition-all duration-300">
      {/* Header - Clickable */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left transition-colors hover:bg-ctf-primary/5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20">
              <AlertCircle className="text-red-400" size={20} />
            </div>
            <div>
              <h3 className="font-display text-lg text-fg">{challenge.title}</h3>
              <p className="text-sm text-fg-subtle">Click to {isExpanded ? 'collapse' : 'expand'}</p>
            </div>
          </div>
          {isExpanded ? (
            <ChevronUp className="text-ctf-primary" size={24} />
          ) : (
            <ChevronDown className="text-fg-subtle" size={24} />
          )}
        </div>
      </button>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4 border-t border-line px-6 pb-6 pt-4">
              {/* Challenge Description */}
              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <AlertCircle size={16} className="text-red-400" />
                  <span className="text-xs font-bold uppercase text-red-400">Challenge</span>
                </div>
                <p className="text-sm text-fg-muted">{challenge.description}</p>
              </div>

              {/* Solution */}
              <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-400" />
                  <span className="text-xs font-bold uppercase text-green-400">Solution</span>
                </div>
                <p className="text-sm text-fg-muted">{challenge.solution}</p>
              </div>

              {/* Technologies Used */}
              {challenge.technologies && challenge.technologies.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-mono uppercase text-fg-subtle">Technologies Used</p>
                  <div className="flex flex-wrap gap-2">
                    {challenge.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded bg-ctf-primary/20 px-3 py-1 text-xs font-mono text-ctf-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Outcome */}
              <div className="rounded-lg border border-ctf-secondary/20 bg-ctf-secondary/5 p-4">
                <div className="mb-2 text-xs font-bold uppercase text-ctf-secondary">Outcome</div>
                <p className="text-sm text-fg">{challenge.outcome}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
