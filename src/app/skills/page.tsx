'use client'

import { useState, useMemo } from 'react'
import type { Metadata } from 'next/types'
import BackgroundScene from '@/components/3d/BackgroundSceneClient'
import { ScrollReveal, FadeIn } from '@/components/animations'
import SkillCard from '@/components/sections/Skills/SkillCard'
import skillsData from '@/data/skills.json'

type SkillCategory = 'all' | 'frontend' | 'backend' | 'blockchain' | 'devops' | 'database' | 'tools'

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all')

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsData.skills
    return skillsData.skills.filter((skill) => skill.category === activeCategory)
  }, [activeCategory])

  const categories = [
    { id: 'all' as SkillCategory, label: 'All Skills', color: '#00ff41' },
    ...skillsData.categories.map(cat => ({
      id: cat.id as SkillCategory,
      label: cat.label,
      color: cat.color
    }))
  ]

  return (
    <main className="relative min-h-screen">
      {/* 3D Background */}
      <BackgroundScene className="fixed inset-0 -z-10" />

      <div className="container-ctf section-padding">
        {/* Hero Section */}
        <ScrollReveal variant="fadeIn">
          <div className="mb-16 text-center">
            <h1 className="mb-4 font-display text-h1 uppercase text-ctf-primary">
              Skills & Expertise
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-fg-muted">
              Technologies I've mastered through {skillsData.summary.totalYearsExperience}+ years of building production applications
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Overview */}
        <ScrollReveal variant="slideUp" delay={0.1}>
          <div className="mb-12 grid gap-6 rounded-lg border border-ctf-primary/20 bg-ctf-primary/5 p-8 md:grid-cols-4">
            <div className="text-center">
              <p className="mb-2 font-display text-3xl text-ctf-primary">
                {skillsData.summary.totalSkills}+
              </p>
              <p className="text-sm text-fg-subtle">Technologies</p>
            </div>
            <div className="text-center">
              <p className="mb-2 font-display text-3xl text-ctf-secondary">
                {skillsData.summary.averageProficiency.toFixed(1)}/5
              </p>
              <p className="text-sm text-fg-subtle">Avg Proficiency</p>
            </div>
            <div className="text-center">
              <p className="mb-2 font-display text-3xl text-ctf-primary">
                {skillsData.summary.totalYearsExperience}+
              </p>
              <p className="text-sm text-fg-subtle">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="mb-2 font-display text-3xl text-ctf-secondary">
                {skillsData.summary.categoriesCount}
              </p>
              <p className="text-sm text-fg-subtle">Categories</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal variant="slideUp" delay={0.2}>
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category.id
              const skillCount = category.id === 'all'
                ? skillsData.skills.length
                : skillsData.skills.filter(s => s.category === category.id).length

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`group relative rounded-lg border px-6 py-3 font-display transition-all ${
                    isActive
                      ? 'border-ctf-primary bg-ctf-primary/20 text-ctf-primary shadow-glow-green'
                      : 'border-line bg-dark-surface text-fg-muted hover:border-ctf-primary/50 hover:text-ctf-primary'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {category.label}
                    <span className={`text-xs ${isActive ? 'text-ctf-primary' : 'text-fg-subtle'}`}>
                      ({skillCount})
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, index) => (
            <FadeIn key={skill.id} delay={0.3 + index * 0.05}>
              <SkillCard
                name={skill.name}
                category={skill.category}
                proficiency={skill.proficiency}
                yearsOfExperience={skill.yearsOfExperience}
                description={skill.description}
                keyAchievements={skill.keyAchievements}
                relatedProjectsCount={skill.relatedProjects.length}
                certifications={skill.certifications}
              />
            </FadeIn>
          ))}
        </div>

        {/* Proficiency Legend */}
        <ScrollReveal variant="fadeIn" delay={0.5}>
          <div className="mt-16 rounded-lg border border-ctf-secondary/20 bg-ctf-secondary/5 p-8">
            <h3 className="mb-6 text-center font-display text-xl text-ctf-secondary">
              Proficiency Levels
            </h3>
            <div className="grid gap-4 md:grid-cols-5">
              {skillsData.proficiencyLevels.map((level) => (
                <div key={level.value} className="text-center">
                  <div className="mb-2 font-display text-2xl text-ctf-primary">
                    {level.value}/5
                  </div>
                  <div className="mb-1 text-sm font-semibold text-fg">
                    {level.label}
                  </div>
                  <div className="text-xs text-fg-subtle">
                    {level.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </main>
  )
}
