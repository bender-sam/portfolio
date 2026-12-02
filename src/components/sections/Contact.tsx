import { motion } from 'framer-motion'
import { SectionWrapper } from '../ui'
import { ContactForm } from './ContactForm'
import { contactEmail, socialLinks } from '../../data/navigation'
import { useReducedMotion } from '../../hooks'
import { animationVariants } from '../../utils'

export function Contact() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="contact">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-2 font-mono text-sm text-accent">Contact</h2>
          <h3 className="mb-6 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
            Let&apos;s connect
          </h3>

          <p className="mb-8 font-body leading-relaxed text-text-secondary">
            I&apos;m always open to discussing new opportunities, interesting projects, or
            just chatting about technology. You can find me on GitHub,
            LinkedIn, or Instagram.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.platform}
                href={link.url}
                target={link.url.startsWith('mailto') ? undefined : '_blank'}
                rel={link.url.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={`Visit ${link.platform}`}
                className="flex h-12 w-12 items-center justify-center rounded-lg border border-navy-700 text-text-muted transition-colors hover:border-accent/30 hover:text-accent"
                variants={prefersReducedMotion ? undefined : animationVariants.fadeUp}
                initial={prefersReducedMotion ? undefined : 'hidden'}
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d={link.icon} />
                </svg>
              </motion.a>
            ))}
          </div>
        </div>

        {contactEmail && <ContactForm recipient={contactEmail} />}
      </div>
    </SectionWrapper>
  )
}
