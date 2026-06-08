import type { Metadata } from 'next'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal, FadeIn } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: `About - ${SITE_CONFIG.name}`,
  description: 'Learn more about my journey, skills, and expertise in Web3 development and blockchain technology.',
}

export default function AboutPage() {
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
              About Me
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              Full-Stack Developer & Blockchain Architect
            </p>
          </div>
        </ScrollReveal>

        {/* Main Content */}
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Introduction */}
          <ScrollReveal variant="slideUp" delay={0.2}>
            <div className="card-ctf p-8">
              <h2 className="mb-4 font-display text-h2 text-ctf-secondary">
                Introduction
              </h2>
              <div className="space-y-4 text-fg-muted">
                <p>
                  Hi, I'm Mohsin Manzoor Bhat, a passionate developer specializing in Web3
                  technologies, blockchain development, and full-stack applications. With a strong
                  foundation in both traditional and decentralized technologies, I create
                  innovative solutions that bridge the gap between Web2 and Web3.
                </p>
                <p>
                  My journey in software development has led me to work on various projects
                  ranging from educational platforms to blockchain-based applications, always
                  with a focus on security, scalability, and user experience.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Skills Section */}
          <ScrollReveal variant="slideUp" delay={0.3}>
            <div className="card-ctf p-8">
              <h2 className="mb-6 font-display text-h2 text-ctf-secondary">
                Technical Expertise
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {/* Frontend */}
                <div>
                  <h3 className="mb-3 font-display text-h3 text-ctf-primary">
                    Frontend Development
                  </h3>
                  <ul className="space-y-2 text-fg-muted">
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      React.js, Next.js, TypeScript
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Tailwind CSS, Framer Motion
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Three.js, WebGL, 3D Graphics
                    </li>
                  </ul>
                </div>

                {/* Backend */}
                <div>
                  <h3 className="mb-3 font-display text-h3 text-ctf-primary">
                    Backend Development
                  </h3>
                  <ul className="space-y-2 text-fg-muted">
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Node.js, Express, NestJS
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      PostgreSQL, MongoDB, Redis
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      RESTful APIs, GraphQL, WebSockets
                    </li>
                  </ul>
                </div>

                {/* Blockchain */}
                <div>
                  <h3 className="mb-3 font-display text-h3 text-ctf-primary">
                    Blockchain & Web3
                  </h3>
                  <ul className="space-y-2 text-fg-muted">
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Solidity, Smart Contracts
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Ethereum, Polygon, Hardhat
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      ethers.js, Web3.js, IPFS
                    </li>
                  </ul>
                </div>

                {/* DevOps & Tools */}
                <div>
                  <h3 className="mb-3 font-display text-h3 text-ctf-primary">
                    DevOps & Tools
                  </h3>
                  <ul className="space-y-2 text-fg-muted">
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Docker, Kubernetes, CI/CD
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Git, GitHub Actions, AWS
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-ctf-primary">▹</span>
                      Linux, Bash, System Administration
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Values & Approach */}
          <ScrollReveal variant="slideUp" delay={0.4}>
            <div className="card-ctf p-8">
              <h2 className="mb-4 font-display text-h2 text-ctf-secondary">
                My Approach
              </h2>
              <div className="space-y-4 text-fg-muted">
                <p>
                  I believe in writing clean, maintainable code that follows SOLID principles and
                  industry best practices. Security is always a top priority, especially in
                  blockchain development where smart contract vulnerabilities can have serious
                  consequences.
                </p>
                <p>
                  My development process emphasizes thorough testing, continuous integration, and
                  comprehensive documentation. I stay up-to-date with the latest technologies and
                  continuously refine my skills to deliver cutting-edge solutions.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  )
}
