import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks'
import { animationVariants, staggerContainer } from '../../utils'
import type { AnimationVariant } from '../../types'

interface SectionWrapperProps {
  children: React.ReactNode
  id: string
  className?: string
  animation?: AnimationVariant
}

export function SectionWrapper({
  children,
  id,
  className = '',
  animation = 'fadeUp',
}: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id={id} className={`scroll-mt-12 px-8 py-12 md:scroll-mt-6 md:px-12 md:py-16 lg:px-16 ${className}`}>
      <motion.div
        className="mx-auto max-w-6xl"
        variants={prefersReducedMotion ? undefined : staggerContainer}
        initial={prefersReducedMotion ? undefined : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div
          variants={prefersReducedMotion ? undefined : animationVariants[animation]}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </section>
  )
}
