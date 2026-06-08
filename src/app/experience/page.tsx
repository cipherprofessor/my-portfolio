import type { Metadata } from 'next'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: `Experience - ${SITE_CONFIG.name}`,
  description: 'My professional journey, work experience, and educational background.',
}

// Sample experience data (replace with actual data)
const experiences = [
  {
    title: 'Full-Stack Developer',
    company: 'Self-Employed / Freelance',
    period: '2022 - Present',
    type: 'Freelance',
    description: 'Building innovative Web3 applications and blockchain solutions',
    achievements: [
      'Developed multiple smart contracts and DApps on Ethereum and Polygon',
      'Created full-stack educational platforms serving thousands of users',
      'Implemented secure authentication and payment systems',
      'Led development of CyberFort CTF platform and Academy LMS',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Solidity', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Blockchain Developer',
    company: 'Various Projects',
    period: '2021 - 2022',
    type: 'Contract',
    description: 'Specialized in smart contract development and Web3 integrations',
    achievements: [
      'Developed and audited smart contracts for DeFi protocols',
      'Integrated Web3 wallets and blockchain interactions',
      'Implemented NFT minting and marketplace functionality',
      'Optimized gas usage and contract security',
    ],
    technologies: ['Solidity', 'Hardhat', 'ethers.js', 'IPFS', 'Ethereum'],
  },
]

const education = [
  {
    degree: 'Computer Science',
    institution: 'University',
    period: '2018 - 2022',
    description: 'Focused on software engineering, algorithms, and blockchain technology',
  },
]

export default function ExperiencePage() {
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
              Experience
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              My professional journey and educational background
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto max-w-4xl space-y-16">
          {/* Work Experience */}
          <div>
            <ScrollReveal variant="slideUp" delay={0.2}>
              <h2 className="mb-8 font-display text-h2 text-ctf-secondary">
                Work Experience
              </h2>
            </ScrollReveal>

            <div className="relative space-y-8">
              {/* Timeline Line */}
              <div className="absolute left-[7px] top-8 bottom-8 w-px bg-gradient-to-b from-ctf-primary via-ctf-secondary to-transparent" />

              {experiences.map((exp, index) => (
                <ScrollReveal
                  key={index}
                  variant="slideRight"
                  delay={0.3 + index * 0.1}
                >
                  <div className="relative pl-12">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-ctf-primary bg-dark" />

                    <div className="card-ctf p-6">
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-h3 text-ctf-primary">
                            {exp.title}
                          </h3>
                          <p className="text-lg text-fg-muted">{exp.company}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block rounded-full border border-ctf-secondary/20 bg-ctf-secondary/10 px-3 py-1 text-sm text-ctf-secondary">
                            {exp.type}
                          </span>
                          <p className="mt-2 text-sm text-fg-faint">{exp.period}</p>
                        </div>
                      </div>

                      <p className="mb-4 text-fg-muted">{exp.description}</p>

                      {/* Achievements */}
                      <div className="mb-4">
                        <h4 className="mb-2 text-sm font-semibold text-fg">
                          Key Achievements:
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-fg-muted">
                              <span className="mt-1 text-ctf-primary">▹</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-dark-elevated px-3 py-1 text-xs text-fg-subtle"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <ScrollReveal variant="slideUp" delay={0.5}>
              <h2 className="mb-8 font-display text-h2 text-ctf-secondary">
                Education
              </h2>
            </ScrollReveal>

            <div className="relative space-y-8">
              {/* Timeline Line */}
              <div className="absolute left-[7px] top-8 bottom-8 w-px bg-gradient-to-b from-ctf-primary via-ctf-secondary to-transparent" />

              {education.map((edu, index) => (
                <ScrollReveal
                  key={index}
                  variant="slideRight"
                  delay={0.6 + index * 0.1}
                >
                  <div className="relative pl-12">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-ctf-secondary bg-dark" />

                    <div className="card-ctf p-6">
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-h3 text-ctf-primary">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-fg-muted">{edu.institution}</p>
                        </div>
                        <p className="text-sm text-fg-faint">{edu.period}</p>
                      </div>
                      <p className="text-fg-muted">{edu.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
