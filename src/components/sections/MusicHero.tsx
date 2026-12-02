import { motion } from 'framer-motion'
import { AnimatedText, Button, RoleSwitch } from '../ui'
import { useReducedMotion } from '../../hooks'

interface MusicHeroProps {
  onPreviewEngineer: (previewing: boolean) => void
}

export function MusicHero({ onPreviewEngineer }: MusicHeroProps) {
  const prefersReducedMotion = useReducedMotion()

  const handleScrollToCredits = (): void => {
    const el = document.getElementById('credits')
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="music-hero"
      className="flex min-h-screen items-center justify-center px-8 md:px-12 lg:px-16"
      aria-label="Introduction"
    >
      <div className="max-w-4xl text-center">
        <motion.p
          className="mb-4 font-mono text-sm text-accent"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Hello, I&apos;m
        </motion.p>

        <AnimatedText
          text="Samuel Bender"
          as="h1"
          className="mb-4 font-display text-5xl font-bold leading-normal text-text-primary md:text-7xl lg:text-8xl"
          delay={0.2}
        />

        <motion.p
          className="mb-6 font-display text-xl font-medium text-text-secondary md:text-2xl"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <RoleSwitch
            active="musician"
            musicianLabel="Professional Violist"
            onPreview={onPreviewEngineer}
          />
        </motion.p>

        <motion.p
          className="mx-auto mb-10 max-w-xl font-body text-lg leading-relaxed text-text-secondary"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          I record soundtracks for film, television, and video games.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <Button
            variant="primary"
            onClick={handleScrollToCredits}
            ariaLabel="View recording credits"
          >
            View Credits
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
