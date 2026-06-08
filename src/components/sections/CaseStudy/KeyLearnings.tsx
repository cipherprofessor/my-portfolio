'use client'

import { Lightbulb, Code, Briefcase } from 'lucide-react'
import { FadeIn } from '@/components/animations'

interface KeyLearningsProps {
  technical?: string[]
  business?: string[]
}

export default function KeyLearnings({ technical, business }: KeyLearningsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Technical Learnings */}
      {technical && technical.length > 0 && (
        <FadeIn delay={0.1}>
          <div className="card-ctf h-full p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ctf-primary/20">
                <Code className="text-ctf-primary" size={20} />
              </div>
              <h3 className="font-display text-lg text-ctf-primary">Technical Insights</h3>
            </div>
            <ul className="space-y-3">
              {technical.map((learning, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 flex-shrink-0 text-ctf-primary" size={16} />
                  <span className="text-sm text-fg-muted">{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      )}

      {/* Business Learnings */}
      {business && business.length > 0 && (
        <FadeIn delay={0.2}>
          <div className="card-ctf h-full p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ctf-secondary/20">
                <Briefcase className="text-ctf-secondary" size={20} />
              </div>
              <h3 className="font-display text-lg text-ctf-secondary">Business Insights</h3>
            </div>
            <ul className="space-y-3">
              {business.map((learning, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 flex-shrink-0 text-ctf-secondary" size={16} />
                  <span className="text-sm text-fg-muted">{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      )}
    </div>
  )
}
