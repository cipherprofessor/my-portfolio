'use client'

import { FadeIn } from '@/components/animations'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface Metric {
  label: string
  value: string
  improvement?: string
  description: string
}

interface MetricsGridProps {
  metrics: Metric[]
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const getImprovementColor = (improvement?: string) => {
    if (!improvement) return ''
    if (improvement.startsWith('+') || improvement.startsWith('↑')) return 'text-green-400'
    if (improvement.startsWith('-') || improvement.startsWith('↓')) return 'text-red-400'
    return 'text-ctf-secondary'
  }

  const getImprovementIcon = (improvement?: string) => {
    if (!improvement) return null
    if (improvement.startsWith('+') || improvement.startsWith('↑'))
      return <TrendingUp size={16} className="text-green-400" />
    if (improvement.startsWith('-') || improvement.startsWith('↓'))
      return <TrendingDown size={16} className="text-red-400" />
    return null
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <FadeIn key={index} delay={index * 0.1}>
          <div className="card-ctf group p-6 transition-all duration-300 hover:-translate-y-1">
            <div className="mb-2 text-xs uppercase text-fg-subtle">
              {metric.label}
            </div>
            <div className="mb-2 font-display text-3xl text-ctf-primary">
              {metric.value}
            </div>
            {metric.improvement && (
              <div className={`mb-3 flex items-center gap-1 text-sm font-bold ${getImprovementColor(metric.improvement)}`}>
                {getImprovementIcon(metric.improvement)}
                <span>{metric.improvement}</span>
              </div>
            )}
            <p className="text-xs text-fg-muted">{metric.description}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  )
}
