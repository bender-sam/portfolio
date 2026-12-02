import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper, Card, Badge, Button } from '../ui'
import { projects } from '../../data/projects'
import { useReducedMotion } from '../../hooks'
import type { TechTag } from '../../types'

const filterCategories: Array<{ label: string; value: TechTag['category'] | 'all' }> = [
  { label: 'All', value: 'all' },
  { label: 'Languages', value: 'language' },
  { label: 'Frameworks', value: 'framework' },
  { label: 'Tools', value: 'tool' },
  { label: 'Cloud', value: 'cloud' },
  { label: 'Databases', value: 'database' },
]

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<TechTag['category'] | 'all'>('all')
  const prefersReducedMotion = useReducedMotion()

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects
    return projects.filter((p) => p.techStack.some((t) => t.category === activeFilter))
  }, [activeFilter])

  return (
    <SectionWrapper id="projects">
      <h2 className="mb-2 font-mono text-sm text-accent">Projects</h2>
      <h3 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
        Things I&apos;ve built
      </h3>

      {/* Filters */}
      <div className="mb-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filterCategories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveFilter(cat.value)}
            role="tab"
            aria-selected={activeFilter === cat.value}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-200 ${
              activeFilter === cat.value
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-navy-700 text-text-muted hover:border-navy-600 hover:text-text-secondary'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={project.featured ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <Card className="flex h-full flex-col">
                {project.featured && (
                  <span className="mb-3 inline-block w-fit rounded-full bg-accent/10 px-3 py-0.5 font-mono text-xs text-accent">
                    Featured
                  </span>
                )}

                <h4 className="mb-2 font-display text-xl font-bold text-text-primary">
                  {project.title}
                </h4>

                <p className="mb-4 flex-1 font-body text-sm leading-relaxed text-text-secondary">
                  {project.longDescription ?? project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech.name} tag={tech} />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <Button
                      variant="ghost"
                      href={project.githubUrl}
                      ariaLabel={`View ${project.title} source on GitHub`}
                    >
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      Code
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      variant="ghost"
                      href={project.liveUrl}
                      ariaLabel={`View ${project.title} live demo`}
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      Live
                    </Button>
                  )}
                  {project.status === 'in-progress' && (
                    <span className="ml-auto font-mono text-xs text-amber-400">
                      In Progress
                    </span>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}
