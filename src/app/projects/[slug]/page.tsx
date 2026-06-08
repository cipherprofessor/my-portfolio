import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal } from '@/components/animations'
import { SITE_CONFIG, CATEGORY_COLORS, STATUS_COLORS } from '@/lib/constants'
import { slugify } from '@/lib/utils'
import projectsData from '@/data/projects.json'
import MetricsGrid from '@/components/sections/CaseStudy/MetricsGrid'
import TechnicalChallenge from '@/components/sections/CaseStudy/TechnicalChallenge'
import KeyLearnings from '@/components/sections/CaseStudy/KeyLearnings'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

// Generate static params for all projects
export async function generateStaticParams() {
  return projectsData.projects.map((project) => ({
    slug: slugify(project.name),
  }))
}

// Generate metadata for each project
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projectsData.projects.find((p) => slugify(p.name) === slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.name} - ${SITE_CONFIG.name}`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projectsData.projects.find((p) => slugify(p.name) === slug)

  if (!project) {
    notFound()
  }

  const categoryColor = CATEGORY_COLORS[project.category as keyof typeof CATEGORY_COLORS]
  const statusColor = STATUS_COLORS[project.status as keyof typeof STATUS_COLORS]

  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      {/* Content */}
      <div className="container-ctf section-padding">
        {/* Back Button */}
        <ScrollReveal variant="fadeIn">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 text-ctf-primary hover:text-ctf-secondary transition-colors"
          >
            <span>←</span>
            <span>Back to Projects</span>
          </Link>
        </ScrollReveal>

        <div className="mx-auto max-w-4xl">
          {/* Project Header */}
          <ScrollReveal variant="slideUp" delay={0.1}>
            <div className="mb-8">
              {/* Category & Status */}
              <div className="mb-4 flex items-center gap-4">
                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-medium ${categoryColor?.bg} ${categoryColor?.text} ${categoryColor?.border} border`}
                >
                  {project.category}
                </span>
                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-medium ${statusColor?.bg} ${statusColor?.text} ${statusColor?.border} border`}
                >
                  {project.status}
                </span>
              </div>

              {/* Project Title */}
              <h1 className="mb-4 font-display text-h1 uppercase text-ctf-primary">
                {project.name}
              </h1>

              {/* Description */}
              <p className="text-lg text-fg-muted">{project.description}</p>

              {/* Links */}
              <div className="mt-6 flex flex-wrap gap-4">
                {project.gitHubUrl && (
                  <Link
                    href={project.gitHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border-2 border-ctf-primary bg-ctf-primary/10 px-6 py-2 font-display text-ctf-primary transition-all hover:bg-ctf-primary hover:text-dark"
                  >
                    View on GitHub
                  </Link>
                )}
                {project.liveUrl && (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border-2 border-ctf-secondary bg-ctf-secondary/10 px-6 py-2 font-display text-ctf-secondary transition-all hover:bg-ctf-secondary hover:text-dark"
                  >
                    Live Demo
                  </Link>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Key Features */}
          <ScrollReveal variant="slideUp" delay={0.2}>
            <div className="card-ctf mb-8 p-8">
              <h2 className="mb-6 font-display text-h2 text-ctf-secondary">
                Key Features
              </h2>
              <ul className="space-y-3">
                {project.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 text-ctf-primary">▹</span>
                    <span className="text-fg-muted">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Technologies */}
          <ScrollReveal variant="slideUp" delay={0.3}>
            <div className="card-ctf mb-8 p-8">
              <h2 className="mb-6 font-display text-h2 text-ctf-secondary">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-line bg-dark-elevated px-4 py-2 text-sm text-fg-muted hover:border-ctf-primary hover:text-ctf-primary transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Metrics (if available) */}
          {project.metrics && (
            <ScrollReveal variant="slideUp" delay={0.4}>
              <div className="card-ctf mb-8 p-8">
                <h2 className="mb-6 font-display text-h2 text-ctf-secondary">
                  Project Stats
                </h2>
                <div className="grid gap-6 sm:grid-cols-3">
                  {project.metrics.stars !== undefined && (
                    <div className="text-center">
                      <div className="mb-2 text-3xl">⭐</div>
                      <div className="text-2xl font-bold text-ctf-primary">
                        {project.metrics.stars}
                      </div>
                      <div className="text-sm text-fg-faint">Stars</div>
                    </div>
                  )}
                  {project.metrics.forks !== undefined && (
                    <div className="text-center">
                      <div className="mb-2 text-3xl">🔱</div>
                      <div className="text-2xl font-bold text-ctf-primary">
                        {project.metrics.forks}
                      </div>
                      <div className="text-sm text-fg-faint">Forks</div>
                    </div>
                  )}
                  {project.metrics.contributors !== undefined && (
                    <div className="text-center">
                      <div className="mb-2 text-3xl">👥</div>
                      <div className="text-2xl font-bold text-ctf-primary">
                        {project.metrics.contributors}
                      </div>
                      <div className="text-sm text-fg-faint">Contributors</div>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Case Study Sections - Only show if case study data exists */}
          {(project as any).caseStudy && (
            <>
              {/* Case Study Divider */}
              <div className="my-16">
                <div className="mx-auto max-w-md text-center">
                  <div className="mb-4 flex items-center gap-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-ctf-primary"></div>
                    <span className="font-display text-xl uppercase text-ctf-primary">Case Study</span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-ctf-primary"></div>
                  </div>
                  <p className="text-sm text-fg-subtle">
                    Detailed analysis of challenges, solutions, and outcomes
                  </p>
                </div>
              </div>

              {/* Problem Statement */}
              {(project as any).caseStudy.problemStatement && (
                <ScrollReveal variant="slideUp" delay={0.6}>
                  <div className="card-ctf mb-8 p-8">
                    <h2 className="mb-6 font-display text-h2 text-ctf-primary">
                      The Challenge
                    </h2>
                    <p className="mb-6 text-lg text-fg">
                      {(project as any).caseStudy.problemStatement.challenge}
                    </p>
                    {(project as any).caseStudy.problemStatement.background && (
                      <p className="mb-6 text-fg-muted">
                        {(project as any).caseStudy.problemStatement.background}
                      </p>
                    )}
                    {(project as any).caseStudy.problemStatement.painPoints && (
                      <div>
                        <h3 className="mb-3 font-display text-lg text-fg">Key Pain Points</h3>
                        <ul className="space-y-2">
                          {(project as any).caseStudy.problemStatement.painPoints.map((point: string, i: number) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="text-red-400">✗</span>
                              <span className="text-fg-muted">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              )}

              {/* Solution Overview */}
              {(project as any).caseStudy.solution && (
                <ScrollReveal variant="slideUp" delay={0.7}>
                  <div className="card-ctf mb-8 p-8">
                    <h2 className="mb-6 font-display text-h2 text-ctf-secondary">
                      The Solution
                    </h2>
                    <p className="mb-6 text-lg text-fg">
                      {(project as any).caseStudy.solution.overview}
                    </p>
                    {(project as any).caseStudy.solution.keyDecisions && (
                      <div>
                        <h3 className="mb-3 font-display text-lg text-fg">Key Technical Decisions</h3>
                        <ul className="space-y-2">
                          {(project as any).caseStudy.solution.keyDecisions.map((decision: string, i: number) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="text-ctf-primary">✓</span>
                              <span className="text-fg-muted">{decision}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              )}

              {/* Results & Impact */}
              {(project as any).caseStudy.results && (
                <>
                  <ScrollReveal variant="slideUp" delay={0.8}>
                    <h2 className="mb-6 text-center font-display text-h2 text-ctf-primary">
                      Results & Impact
                    </h2>
                  </ScrollReveal>

                  {(project as any).caseStudy.results.metrics && (
                    <ScrollReveal variant="slideUp" delay={0.9}>
                      <div className="mb-8">
                        <MetricsGrid metrics={(project as any).caseStudy.results.metrics} />
                      </div>
                    </ScrollReveal>
                  )}

                  {(project as any).caseStudy.results.impact && (
                    <ScrollReveal variant="slideUp" delay={1.0}>
                      <div className="card-ctf mb-8 border-ctf-primary/30 bg-ctf-primary/5 p-8 text-center">
                        <p className="text-lg text-fg">
                          {(project as any).caseStudy.results.impact}
                        </p>
                      </div>
                    </ScrollReveal>
                  )}
                </>
              )}

              {/* Technical Challenges */}
              {(project as any).caseStudy.challenges && (project as any).caseStudy.challenges.length > 0 && (
                <>
                  <ScrollReveal variant="slideUp" delay={1.1}>
                    <h2 className="mb-6 text-center font-display text-h2 text-ctf-secondary">
                      Technical Challenges Overcome
                    </h2>
                  </ScrollReveal>
                  <div className="mb-8 space-y-4">
                    {(project as any).caseStudy.challenges.map((challenge: any, i: number) => (
                      <ScrollReveal key={i} variant="slideUp" delay={1.2 + i * 0.1}>
                        <TechnicalChallenge challenge={challenge} index={i} />
                      </ScrollReveal>
                    ))}
                  </div>
                </>
              )}

              {/* Key Learnings */}
              {(project as any).caseStudy.learnings && (
                <>
                  <ScrollReveal variant="slideUp" delay={1.4}>
                    <h2 className="mb-6 text-center font-display text-h2 text-ctf-primary">
                      Key Learnings
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal variant="slideUp" delay={1.5}>
                    <div className="mb-8">
                      <KeyLearnings
                        technical={(project as any).caseStudy.learnings.technical}
                        business={(project as any).caseStudy.learnings.business}
                      />
                    </div>
                  </ScrollReveal>
                </>
              )}
            </>
          )}

          {/* Related Projects */}
          <ScrollReveal variant="slideUp" delay={0.5}>
            <div className="text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-ctf-primary hover:text-ctf-secondary transition-colors"
              >
                <span>View All Projects</span>
                <span>→</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  )
}
