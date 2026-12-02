import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = true }: CardProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className={`relative rounded-xl border border-navy-700/50 bg-surface p-6 ${className}`}
      whileHover={
        hover && !prefersReducedMotion
          ? {
              y: -4,
              borderColor: 'rgba(163, 177, 138, 0.4)',
              boxShadow: '0 0 30px rgba(163, 177, 138, 0.1)',
            }
          : undefined
      }
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  )
}
