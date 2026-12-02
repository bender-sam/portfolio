import { motion } from 'framer-motion'
import { SectionWrapper, Card } from '../ui'
import { useReducedMotion } from '../../hooks'
import { animationVariants } from '../../utils'
import headshotImg from '../../assets/headshot.jpg'

const stats = [
  { label: 'Years Experience', value: '5+' },
  { label: 'Projects Shipped', value: '10+' },
  { label: 'Teams Led', value: '2' },
]

export function About() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="about">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        {/* Avatar */}
        <div className="flex items-start justify-center lg:col-span-2">
          <motion.div
            className="relative"
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-64 w-64 overflow-hidden rounded-2xl border-2 border-navy-700 bg-navy-800 md:h-80 md:w-80">
              <img
                src={headshotImg}
                alt="Samuel Bender"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              className="absolute -bottom-3 -right-3 h-64 w-64 rounded-2xl border border-accent/20 md:h-80 md:w-80"
              aria-hidden="true"
            />
          </motion.div>
        </div>

        {/* Bio */}
        <div className="lg:col-span-3">
          <h2 className="mb-2 font-mono text-sm text-accent">About Me</h2>
          <h3 className="mb-6 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
            Building software that scales
          </h3>

          <div className="mb-8 space-y-4 font-body text-text-secondary leading-relaxed">
            <p>
              I am a Senior Software Engineer with 5+ years of experience building reliable
              backend systems and the tooling that supports them end to end. Most of my work
              is in TypeScript/JavaScript, where I design and optimize APIs and integrations,
              and I focus on performance through batching, smarter filtering, and practical
              instrumentation. I also work frequently with serverless, AWS-style architectures
              (including Lambda-based orchestration) and care deeply about production readiness
              through CI/CD, testing strategy (unit and E2E), and observability (logging,
              monitoring, and alerting).
            </p>
            <p>
              I especially enjoy acting as an intermediary between complex business problems
              and elegant technical solutions. I like partnering closely with product and
              engineering stakeholders to clarify requirements, align on architecture, and
              deliver pragmatic increments that move outcomes forward without overcomplicating
              the system.
            </p>
            <p>
              When I&apos;m not writing code, you&apos;ll find me recording movie and video
              game soundtracks professionally, and my work has been featured in productions
              for studios such as Netflix, Universal, Apple, Sony, and more.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={prefersReducedMotion ? undefined : animationVariants.fadeUp}
                initial={prefersReducedMotion ? undefined : 'hidden'}
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Card hover={false} className="text-center">
                  <p className="font-display text-2xl font-bold text-accent">{stat.value}</p>
                  <p className="mt-1 font-body text-xs text-text-muted">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
