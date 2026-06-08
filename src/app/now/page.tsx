import type { Metadata } from 'next'
import { Calendar, BookOpen, Code2, Target, Trophy, Zap, Clock } from 'lucide-react'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal, FadeIn } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'
import nowData from '@/data/now.json'

export const metadata: Metadata = {
  title: `Now - ${SITE_CONFIG.name}`,
  description: "What I'm currently working on, learning, and building. My active projects, goals, and recent achievements.",
}

// Format date to readable string
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Get days since date
function daysSince(dateString: string): number {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export default function NowPage() {
  const lastUpdatedDays = daysSince(nowData.lastUpdated)

  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      <div className="container-ctf section-padding">
        {/* Hero Section */}
        <ScrollReveal variant="fadeIn">
          <div className="mb-16">
            <h1 className="mb-4 font-display text-h1 uppercase text-ctf-primary">
              $ cat now.txt
            </h1>
            <p className="mb-6 max-w-2xl text-lg text-fg-muted">
              What I'm currently focused on, learning, and building. Inspired by{' '}
              <a
                href="https://nownownow.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ctf-secondary hover:text-ctf-primary transition-colors underline"
              >
                nownownow.com
              </a>
            </p>

            {/* Availability Status */}
            <div className="inline-flex items-center gap-3 rounded-lg border border-ctf-primary/30 bg-ctf-primary/5 px-6 py-3">
              <div className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ctf-primary opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-ctf-primary"></span>
              </div>
              <span className="font-mono text-sm text-ctf-primary">{nowData.availability.message}</span>
            </div>

            <p className="mt-4 font-mono text-xs text-fg-subtle">
              Last updated: {formatDate(nowData.lastUpdated)} ({lastUpdatedDays} days ago)
            </p>
          </div>
        </ScrollReveal>

        {/* Current Focus */}
        <ScrollReveal variant="slideUp" delay={0.1}>
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <Zap className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Current Focus</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {nowData.currentFocus.map((item, index) => (
                <FadeIn key={item.id} delay={0.1 + index * 0.1}>
                  <div className="card-ctf p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h3 className="mb-2 font-display text-xl text-fg">{item.title}</h3>
                        <p className="text-sm text-fg-muted">{item.description}</p>
                      </div>
                      <span
                        className={`rounded px-3 py-1 text-xs font-bold uppercase ${
                          item.priority === 'high'
                            ? 'bg-red-500/20 text-red-400'
                            : item.priority === 'medium'
                            ? 'bg-amber-500/20 text-amber-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {item.priority}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-fg-subtle">Progress</span>
                        <span className="text-ctf-primary">{item.progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-dark-elevated">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-ctf-primary to-ctf-secondary transition-all duration-500"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-fg-subtle">
                      <span>Started: {formatDate(item.startDate)}</span>
                      <span>•</span>
                      <span>Target: {formatDate(item.targetDate)}</span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Learning */}
        <ScrollReveal variant="slideUp" delay={0.2}>
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Currently Learning</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {nowData.learning.map((item, index) => (
                <FadeIn key={item.id} delay={0.2 + index * 0.1}>
                  <div className="card-ctf flex h-full flex-col p-6">
                    <div className="mb-4 flex-1">
                      <h3 className="mb-2 font-display text-lg text-fg">{item.title}</h3>
                      <p className="mb-2 text-xs text-fg-subtle">{item.platform}</p>
                    </div>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-fg-subtle">Completion</span>
                        <span className="text-ctf-primary">{item.progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-dark-elevated">
                        <div
                          className="h-full rounded-full bg-ctf-primary transition-all duration-500"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>

                    {item.estimatedCompletion && (
                      <p className="mb-3 text-xs text-fg-subtle">
                        ETA: {formatDate(item.estimatedCompletion)}
                      </p>
                    )}

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-ctf-primary hover:text-ctf-secondary transition-colors"
                      >
                        View Course →
                      </a>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Reading */}
        <ScrollReveal variant="slideUp" delay={0.3}>
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Currently Reading</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {nowData.reading.map((book, index) => (
                <FadeIn key={book.id} delay={0.3 + index * 0.1}>
                  <div className="card-ctf p-6">
                    <h3 className="mb-1 font-display text-lg text-fg">{book.title}</h3>
                    <p className="mb-4 text-sm text-fg-subtle">by {book.author}</p>

                    {/* Progress */}
                    {book.totalPages && book.currentPage && (
                      <div className="mb-3">
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-fg-subtle">
                            Page {book.currentPage} of {book.totalPages}
                          </span>
                          <span className="text-ctf-primary">{book.progress}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-dark-elevated">
                          <div
                            className="h-full rounded-full bg-ctf-secondary transition-all duration-500"
                            style={{ width: `${book.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {book.notes && (
                      <div className="rounded border-l-2 border-ctf-secondary/30 bg-dark-elevated/50 p-3">
                        <p className="text-xs text-fg-subtle">{book.notes}</p>
                      </div>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Building */}
        <ScrollReveal variant="slideUp" delay={0.4}>
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <Code2 className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Currently Building</h2>
            </div>

            {nowData.building.map((project, index) => (
              <FadeIn key={project.id} delay={0.4 + index * 0.1}>
                <div className="card-ctf p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="mb-2 font-display text-xl text-ctf-primary">
                        {project.projectName}
                      </h3>
                      <p className="mb-1 text-sm font-mono text-fg-subtle">{project.currentPhase}</p>
                    </div>
                    <span className="rounded bg-ctf-primary/20 px-3 py-1 text-xs font-bold uppercase text-ctf-primary">
                      {project.status}
                    </span>
                  </div>

                  <div className="mb-4 grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-4">
                      <p className="mb-1 text-xs font-mono uppercase text-green-400">Recent</p>
                      <p className="text-sm text-fg">{project.recentMilestone}</p>
                    </div>
                    <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                      <p className="mb-1 text-xs font-mono uppercase text-amber-400">Next</p>
                      <p className="text-sm text-fg">{project.nextMilestone}</p>
                    </div>
                  </div>

                  {project.updates && project.updates.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-mono uppercase text-fg-subtle">Recent Updates</p>
                      <ul className="space-y-2">
                        {project.updates.map((update, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-fg-muted">
                            <span className="text-ctf-primary">✓</span>
                            <span>{update}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </section>
        </ScrollReveal>

        {/* Recently Added to Tech Stack */}
        <ScrollReveal variant="slideUp" delay={0.5}>
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <Clock className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Recently Added to Stack</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {nowData.techStack.recent.map((tech, index) => (
                <FadeIn key={tech.name} delay={0.5 + index * 0.1}>
                  <div className="card-ctf p-5">
                    <div className="mb-2 flex items-start justify-between">
                      <h3 className="font-display text-lg text-ctf-primary">{tech.name}</h3>
                      <span className="rounded bg-ctf-primary/20 px-2 py-1 text-xs font-bold text-ctf-primary">
                        NEW
                      </span>
                    </div>
                    <p className="mb-3 text-xs uppercase text-fg-subtle">{tech.category}</p>
                    <p className="mb-3 text-sm text-fg-muted">{tech.reason}</p>
                    <p className="text-xs text-fg-subtle">
                      Added: {formatDate(tech.addedDate)} ({daysSince(tech.addedDate)} days ago)
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Goals */}
        <ScrollReveal variant="slideUp" delay={0.6}>
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <Target className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Current Goals</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {nowData.goals.map((goal, index) => (
                <FadeIn key={goal.id} delay={0.6 + index * 0.1}>
                  <div className="card-ctf flex h-full flex-col p-6">
                    <h3 className="mb-2 font-display text-lg text-fg">{goal.title}</h3>
                    <p className="mb-4 text-xs uppercase text-fg-subtle">{goal.category}</p>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-fg-subtle">Progress</span>
                        <span className="text-ctf-primary">{goal.progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-dark-elevated">
                        <div
                          className="h-full rounded-full bg-ctf-primary transition-all duration-500"
                          style={{ width: `${goal.progress}%` }}
                        />
                      </div>
                    </div>

                    <p className="mb-4 text-xs text-fg-subtle">Target: {formatDate(goal.targetDate)}</p>

                    {/* Milestones */}
                    <div className="flex-1">
                      <p className="mb-2 text-xs font-mono uppercase text-fg-subtle">Milestones</p>
                      <ul className="space-y-2">
                        {goal.milestones.map((milestone, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className={milestone.completed ? 'text-ctf-primary' : 'text-fg-subtle'}>
                              {milestone.completed ? '✓' : '○'}
                            </span>
                            <span className={milestone.completed ? 'text-fg-subtle line-through' : 'text-fg-muted'}>
                              {milestone.title}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Recent Achievements */}
        <ScrollReveal variant="slideUp" delay={0.7}>
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Trophy className="text-ctf-primary" size={28} />
              <h2 className="font-display text-h2 text-ctf-secondary">Recent Achievements</h2>
            </div>

            <div className="space-y-4">
              {nowData.achievements.map((achievement, index) => (
                <FadeIn key={achievement.id} delay={0.7 + index * 0.1}>
                  <div className="card-ctf p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ctf-primary/20">
                        <Trophy className="text-ctf-primary" size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="mb-2 flex items-start justify-between">
                          <h3 className="font-display text-lg text-ctf-primary">{achievement.title}</h3>
                          <span className="text-xs text-fg-subtle">{formatDate(achievement.date)}</span>
                        </div>
                        <p className="mb-2 text-sm text-fg-muted">{achievement.description}</p>
                        {achievement.impact && (
                          <p className="text-xs text-ctf-secondary">Impact: {achievement.impact}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </main>
  )
}
