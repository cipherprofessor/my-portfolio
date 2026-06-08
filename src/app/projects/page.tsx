import type { Metadata } from 'next'
import Link from 'next/link'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal } from '@/components/animations'
import { SITE_CONFIG, CATEGORY_COLORS, STATUS_COLORS } from '@/lib/constants'
import { slugify } from '@/lib/utils'
import projectsData from '@/data/projects.json'

export const metadata: Metadata = {
  title: `Projects - ${SITE_CONFIG.name}`,
  description: 'Explore my portfolio of Web3, blockchain, and full-stack development projects.',
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      {/* Content */}
      <div className="container-ctf section-padding">
        {/* Hero Section */}
        <ScrollReveal variant="fadeIn">
          <div className="mb-16 text-center">
            <h1 className="mb-4 font-display text-h1 uppercase text-ctf-primary">
              Projects
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              A showcase of my work in Web3, blockchain, and full-stack development
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.projects.map((project, index) => {
            const categoryColor = CATEGORY_COLORS[project.category as keyof typeof CATEGORY_COLORS]
            const statusColor = STATUS_COLORS[project.status as keyof typeof STATUS_COLORS]
            const projectSlug = slugify(project.name)

            return (
              <ScrollReveal
                key={project.name}
                variant="slideUp"
                delay={index * 0.1}
              >
                <Link href={`/projects/${projectSlug}`}>
                  <article className="group card-ctf h-full p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-green">
                    {/* Category & Status */}
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${categoryColor?.bg} ${categoryColor?.text} ${categoryColor?.border} border`}
                      >
                        {project.category}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusColor?.bg} ${statusColor?.text} ${statusColor?.border} border`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Project Name */}
                    <h2 className="mb-3 font-display text-h3 text-ctf-primary group-hover:text-ctf-secondary transition-colors">
                      {project.name}
                    </h2>

                    {/* Description */}
                    <p className="mb-4 text-sm text-fg-muted line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-dark-elevated px-2 py-1 text-xs text-fg-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="rounded bg-dark-elevated px-2 py-1 text-xs text-fg-subtle">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Metrics */}
                    {project.metrics && (
                      <div className="flex items-center gap-4 text-xs text-fg-faint">
                        {project.metrics.stars !== undefined && (
                          <span>⭐ {project.metrics.stars}</span>
                        )}
                        {project.metrics.forks !== undefined && (
                          <span>🔱 {project.metrics.forks}</span>
                        )}
                        {project.metrics.contributors !== undefined && (
                          <span>👥 {project.metrics.contributors}</span>
                        )}
                      </div>
                    )}

                    {/* View More Indicator */}
                    <div className="mt-4 flex items-center gap-2 text-sm text-ctf-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>View Details</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Empty State */}
        {projectsData.projects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-fg-muted">No projects found.</p>
          </div>
        )}
      </div>
    </main>
  )
}
