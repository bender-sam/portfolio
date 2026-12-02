import { useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { AnimatedText, Button } from '../ui'
import { useReducedMotion } from '../../hooks'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const drawParticles = useCallback(
    (canvas: HTMLCanvasElement) => {
      const ctx = canvas.getContext('2d')
      if (!ctx || prefersReducedMotion) return

      interface Particle {
        x: number
        y: number
        vx: number
        vy: number
        size: number
      }

      // Particle positions are in CSS pixels; the bitmap is scaled for sharp displays.
      let width = 0
      let height = 0
      let particles: Particle[] = []
      let animId = 0

      const draw = (): void => {
        ctx.clearRect(0, 0, width, height)

        particles.forEach((p) => {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(163, 177, 138, 0.35)'
          ctx.fill()
        })

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 150) {
              ctx.beginPath()
              ctx.moveTo(particles[i].x, particles[i].y)
              ctx.lineTo(particles[j].x, particles[j].y)
              ctx.strokeStyle = `rgba(163, 177, 138, ${0.1 * (1 - dist / 150)})`
              ctx.stroke()
            }
          }
        }
      }

      const resize = (): void => {
        const nextWidth = canvas.clientWidth
        const nextHeight = canvas.clientHeight
        if (nextWidth === 0 || nextHeight === 0) return

        if (particles.length === 0) {
          // Fewer particles on small screens so the mesh stays airy
          const count = Math.min(40, Math.max(20, Math.round((nextWidth * nextHeight) / 14000)))
          particles = Array.from({ length: count }, () => ({
            x: Math.random() * nextWidth,
            y: Math.random() * nextHeight,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: Math.random() * 2 + 0.5,
          }))
        } else {
          particles.forEach((p) => {
            p.x *= nextWidth / width
            p.y *= nextHeight / height
          })
        }

        width = nextWidth
        height = nextHeight
        const dpr = Math.min(window.devicePixelRatio || 1, 3)
        canvas.width = Math.round(width * dpr)
        canvas.height = Math.round(height * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        draw()
      }

      const animate = (): void => {
        particles.forEach((p) => {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        })
        draw()
        animId = requestAnimationFrame(animate)
      }

      const observer = new ResizeObserver(resize)
      observer.observe(canvas)
      resize()
      animate()

      return () => {
        observer.disconnect()
        cancelAnimationFrame(animId)
      }
    },
    [prefersReducedMotion],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const cleanup = drawParticles(canvas)
    return () => cleanup?.()
  }, [drawParticles])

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
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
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
          Senior Software Engineer
        </motion.h2>

        <motion.p
          className="mx-auto mb-10 max-w-xl font-body text-lg leading-relaxed text-text-muted"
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
