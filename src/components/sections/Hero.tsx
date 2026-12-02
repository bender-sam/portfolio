import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedText, Button, ParticleCanvas, RoleSwitch } from '../ui'
import { useReducedMotion } from '../../hooks'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [previewingMusic, setPreviewingMusic] = useState(false)

  const handleScrollToWork = (): void => {
    const el = document.getElementById('experience')
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-8 md:px-12 lg:px-16"
      aria-label="Introduction"
    >
      <ParticleCanvas
        variant={previewingMusic ? 'notes' : 'code'}
        className="absolute inset-0 h-full w-full"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-950"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.p
          className="mb-4 font-mono text-sm text-accent"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hello, I&apos;m
        </motion.p>

        <AnimatedText
          text="Samuel Bender"
          as="h1"
          className="mb-4 font-display text-5xl font-bold leading-normal text-text-primary md:text-7xl lg:text-8xl"
          delay={0.4}
        />

        <motion.h2
          className="mb-6 font-display text-xl font-medium text-text-secondary md:text-2xl"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <RoleSwitch
            active="engineer"
            musicianLabel="Professional Musician"
            onPreview={setPreviewingMusic}
          />
        </motion.h2>

        <motion.p
          className="mx-auto mb-10 max-w-xl font-body text-lg leading-relaxed text-text-secondary"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          I build reliable backend systems and elegant APIs. Passionate about performance,
          production readiness, and bridging business problems with technical solutions.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-5"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        >
          <Button
            variant="primary"
            onClick={handleScrollToWork}
            ariaLabel="View my work"
          >
            View My Work
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
