import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui'
import { useReducedMotion } from '../../hooks'
import { validateEmail, animationVariants } from '../../utils'
import type { ContactFormData } from '../../types'

interface ContactFormProps {
  recipient: string
}

export function ContactForm({ recipient }: ContactFormProps) {
  const prefersReducedMotion = useReducedMotion()
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(form.email)) newErrors.email = 'Invalid email address'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const handleChange = (field: keyof ContactFormData, value: string): void => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const inputClasses =
    'w-full rounded-lg border border-navy-700 bg-navy-900 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-muted transition-colors duration-200 focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2'

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      variants={prefersReducedMotion ? undefined : animationVariants.slideRight}
      initial={prefersReducedMotion ? undefined : 'hidden'}
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {submitted ? (
        <div className="flex h-full items-center justify-center rounded-xl border border-accent/30 bg-accent/5 p-8">
          <p className="text-center font-body text-lg text-accent">
            Thanks! Your email client should have opened. If not, email me directly at{' '}
            <a
              href={`mailto:${recipient}`}
              className="underline"
              aria-label={`Send email to ${recipient}`}
            >
              {recipient}
            </a>
          </p>
        </div>
      ) : (
        <>
          <div>
            <label htmlFor="name" className="mb-1.5 block font-body text-sm text-text-secondary">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={inputClasses}
              placeholder="Your name"
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 font-body text-xs text-red-400" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block font-body text-sm text-text-secondary">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={inputClasses}
              placeholder="you@example.com"
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 font-body text-xs text-red-400" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block font-body text-sm text-text-secondary">
              Message
            </label>
            <textarea
              id="message"
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              rows={5}
              className={`${inputClasses} resize-none`}
              placeholder="Tell me about your project or idea..."
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-1 font-body text-xs text-red-400" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <Button variant="primary" ariaLabel="Send message">
            Send Message
          </Button>
        </>
      )}
    </motion.form>
  )
}
