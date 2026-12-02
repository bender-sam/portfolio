import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  onClick?: () => void
  ariaLabel: string
  download?: boolean
}

const variantStyles = {
  primary: 'bg-accent text-navy-950 hover:bg-accent-dim',
  secondary: 'border border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/60',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-navy-800/50',
} as const

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  ariaLabel,
  download,
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion()

  const className = `inline-flex items-center gap-3 px-10 py-4 rounded-lg font-body font-medium text-base transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${variantStyles[variant]}`

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { scale: 1.03 },
        whileTap: { scale: 0.97 },
      }

  if (href) {
    return (
      <motion.a
        href={href}
        className={className}
        aria-label={ariaLabel}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        download={download || undefined}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={className}
      onClick={onClick}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
