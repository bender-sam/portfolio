import { motion } from 'framer-motion'
import { SectionWrapper, Badge } from '../ui'
import { experience } from '../../data/experience'
import { useReducedMotion } from '../../hooks'
import { animationVariants } from '../../utils'

export function Experience() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="experience">
      <h2 className="mb-2 font-mono text-sm text-accent">Experience</h2>
      <h3 className="mb-16 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
        Where I&apos;ve worked
      </h3>

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute top-0 left-4 h-full w-px bg-gradient-to-b from-accent/40 via-navy-700 to-transparent md:left-1/2"
          aria-hidden="true"
        />

        {experience.map((item, i) => (
          <motion.article
            key={item.id}
            className={`relative mb-12 flex flex-col md:flex-row ${
              i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
            variants={prefersReducedMotion ? undefined : animationVariants.fadeUp}
            initial={prefersReducedMotion ? undefined : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
          >
            {/* Timeline dot */}
            <div
              className="absolute top-2 left-2.5 z-10 h-3 w-3 rounded-full border-2 border-accent bg-navy-950 md:left-1/2 md:-translate-x-1/2"
              aria-hidden="true"
            />

            {/* Content */}
            <div
              className={`ml-12 rounded-xl border border-navy-700/50 bg-surface p-6 md:ml-0 md:w-[calc(50%-2rem)] ${
                i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <h4 className="font-display text-lg font-bold text-text-primary">
                  {item.role}
                </h4>
                {item.remote && (
                  <span className="rounded-full border border-accent/30 px-2 py-0.5 font-mono text-xs text-accent">
                    Remote
                  </span>
                )}
              </div>

              <p className="mb-1 font-body text-sm font-medium text-accent">
                {item.company}
              </p>
              <p className="mb-4 font-mono text-xs text-text-muted">
                {item.startDate} — {item.endDate} &middot; {item.location}
              </p>

              <ul className="mb-4 space-y-2" role="list">
                {item.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex gap-2 font-body text-sm leading-relaxed text-text-secondary"
                  >
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {item.techUsed.map((tech) => (
                  <Badge key={tech.name} tag={tech} />
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  )
}
