import { motion } from 'framer-motion'
import { SectionWrapper } from '../ui'
import { skillGroups } from '../../data/skills'
import { useReducedMotion } from '../../hooks'
import { animationVariants, staggerContainer } from '../../utils'
import type { TechTag } from '../../types'

const tierColors: Record<TechTag['category'], string> = {
  language: 'border-cyan-400/40 bg-cyan-400/5 text-cyan-300',
  framework: 'border-violet-400/40 bg-violet-400/5 text-violet-300',
  tool: 'border-amber-400/40 bg-amber-400/5 text-amber-300',
  cloud: 'border-emerald-400/40 bg-emerald-400/5 text-emerald-300',
  database: 'border-rose-400/40 bg-rose-400/5 text-rose-300',
}

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="skills">
      <h2 className="mb-2 font-mono text-sm text-accent">Skills</h2>
      <h3 className="mb-16 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
        Tech I work with
      </h3>

      <div className="grid gap-10 md:grid-cols-2">
        {skillGroups.map((group, groupIdx) => (
          <motion.div
            key={group.category}
            variants={prefersReducedMotion ? undefined : staggerContainer}
            initial={prefersReducedMotion ? undefined : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h4 className="mb-5 font-display text-lg font-semibold text-text-primary">
              {group.category}
            </h4>

            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill, skillIdx) => (
                <motion.span
                  key={skill.name}
                  className={`inline-flex items-center rounded-lg border px-4 py-2.5 font-mono text-sm ${tierColors[skill.category]}`}
                  variants={prefersReducedMotion ? undefined : animationVariants.fadeUp}
                  transition={{
                    delay: groupIdx * 0.1 + skillIdx * 0.05,
                    duration: 0.4,
                  }}
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
