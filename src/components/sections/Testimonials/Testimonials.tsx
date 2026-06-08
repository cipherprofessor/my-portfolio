'use client'

import { ScrollReveal, FadeIn } from '@/components/animations'
import TestimonialCard from './TestimonialCard'
import testimonialsData from '@/data/testimonials.json'

interface TestimonialsProps {
  limit?: number
  featured?: boolean
}

export default function Testimonials({ limit, featured = true }: TestimonialsProps) {
  let testimonials = testimonialsData.testimonials

  // Filter featured if requested
  if (featured) {
    testimonials = testimonials.filter((t) => t.featured)
  }

  // Limit number of testimonials
  if (limit) {
    testimonials = testimonials.slice(0, limit)
  }

  return (
    <section className="container-ctf section-padding bg-bg-primary transition-colors duration-300">
      <ScrollReveal variant="fadeIn">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-display text-h2 uppercase text-ctf-primary transition-colors duration-300">
            Client Testimonials
          </h2>
          <p className="mx-auto max-w-2xl text-text-secondary transition-colors duration-300">
            What clients say about working with me on their projects
          </p>
        </div>
      </ScrollReveal>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <FadeIn key={testimonial.id} delay={index * 0.1}>
            <TestimonialCard
              clientName={testimonial.clientName}
              role={testimonial.role}
              company={testimonial.company}
              quote={testimonial.quote}
              rating={testimonial.rating}
              avatar={testimonial.avatar}
              featured={testimonial.featured}
            />
          </FadeIn>
        ))}
      </div>

      {/* Stats Bar */}
      <ScrollReveal variant="slideUp" delay={0.4}>
        <div className="mt-12 grid gap-6 rounded-lg border border-ctf-primary/20 bg-ctf-primary/5 p-8 md:grid-cols-4 transition-all duration-300 hover:border-ctf-primary/30 hover:bg-ctf-primary/8 dark:bg-ctf-primary/5 light:bg-ctf-primary/10">
          <div className="text-center">
            <p className="mb-2 font-display text-3xl text-ctf-primary transition-colors duration-300">
              {testimonialsData.stats.happyClients}+
            </p>
            <p className="text-sm text-text-tertiary transition-colors duration-300">Happy Clients</p>
          </div>
          <div className="text-center">
            <p className="mb-2 font-display text-3xl text-ctf-secondary transition-colors duration-300">
              {testimonialsData.stats.projectsCompleted}
            </p>
            <p className="text-sm text-text-tertiary transition-colors duration-300">Projects Completed</p>
          </div>
          <div className="text-center">
            <p className="mb-2 font-display text-3xl text-ctf-primary transition-colors duration-300">
              {testimonialsData.stats.averageRating.toFixed(1)}/5
            </p>
            <p className="text-sm text-text-tertiary transition-colors duration-300">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="mb-2 font-display text-3xl text-ctf-secondary transition-colors duration-300">
              {testimonialsData.stats.yearsOfExperience}+
            </p>
            <p className="text-sm text-text-tertiary transition-colors duration-300">Years Experience</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
