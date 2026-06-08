import type { Metadata } from 'next'
import Link from 'next/link'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal } from '@/components/animations'
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants'

export const metadata: Metadata = {
  title: `Contact - ${SITE_CONFIG.name}`,
  description: 'Get in touch for collaborations, projects, or just to say hi.',
}

const contactMethods = [
  {
    icon: '📧',
    title: 'Email',
    value: SOCIAL_LINKS.email,
    href: `mailto:${SOCIAL_LINKS.email}`,
    description: 'Best for project inquiries',
  },
  {
    icon: '🐙',
    title: 'GitHub',
    value: '@mohsinbhat',
    href: SOCIAL_LINKS.github,
    description: 'Check out my code',
  },
  {
    icon: '💼',
    title: 'LinkedIn',
    value: 'Mohsin Manzoor Bhat',
    href: SOCIAL_LINKS.linkedin,
    description: 'Professional networking',
  },
  {
    icon: '🐦',
    title: 'Twitter',
    value: '@mohsinbhat',
    href: SOCIAL_LINKS.twitter,
    description: 'Follow for updates',
  },
]

export default function ContactPage() {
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
              Get In Touch
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              Let's collaborate on your next project or just have a chat about technology
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto max-w-4xl">
          {/* Contact Methods */}
          <div className="mb-16 grid gap-6 md:grid-cols-2">
            {contactMethods.map((method, index) => (
              <ScrollReveal
                key={method.title}
                variant="scaleIn"
                delay={0.2 + index * 0.1}
              >
                <Link
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group"
                >
                  <div className="card-ctf h-full p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-green">
                    <div className="mb-4 flex items-center gap-4">
                      <span className="text-4xl">{method.icon}</span>
                      <div>
                        <h3 className="font-display text-h3 text-ctf-primary group-hover:text-ctf-secondary transition-colors">
                          {method.title}
                        </h3>
                        <p className="text-sm text-fg-faint">{method.description}</p>
                      </div>
                    </div>
                    <p className="font-mono text-fg-muted group-hover:text-ctf-primary transition-colors">
                      {method.value}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-ctf-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Connect</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Additional Info */}
          <ScrollReveal variant="slideUp" delay={0.6}>
            <div className="card-ctf p-8 text-center">
              <h2 className="mb-4 font-display text-h2 text-ctf-secondary">
                Let's Build Something Amazing
              </h2>
              <p className="mb-6 text-fg-muted">
                I'm always interested in hearing about new projects, especially those involving
                Web3, blockchain technology, or innovative full-stack applications. Whether you
                have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="rounded-lg border-2 border-ctf-primary bg-ctf-primary/10 px-6 py-3 font-display text-ctf-primary transition-all hover:bg-ctf-primary hover:text-dark"
                >
                  Send Email
                </Link>
                <Link
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border-2 border-ctf-secondary bg-ctf-secondary/10 px-6 py-3 font-display text-ctf-secondary transition-all hover:bg-ctf-secondary hover:text-dark"
                >
                  View GitHub
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Terminal-style CTA */}
          <ScrollReveal variant="slideUp" delay={0.8}>
            <div className="mt-8 terminal p-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-ctf-primary">$</span>
                <span className="text-fg-muted">contact --mode=collaboration</span>
              </div>
              <div className="text-fg-subtle">
                <span className="text-ctf-secondary">&gt;</span> Ready to collaborate on your next big idea...
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  )
}
