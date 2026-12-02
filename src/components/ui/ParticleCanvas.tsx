import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks'

type ParticleVariant = 'dots' | 'code' | 'notes'

interface ParticleCanvasProps {
  /** Changing this morphs the particles in place. */
  variant?: ParticleVariant
  className?: string
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  index: number
  phase: number
}

type DrawParticle = (
  ctx: CanvasRenderingContext2D,
  p: Particle,
  scale: number,
  time: number,
) => void

const PARTICLE_COLOR = 'rgba(163, 177, 138, 0.35)'
// Text strokes are thinner than the solid shapes, so they need more contrast
const CODE_COLOR = 'rgba(163, 177, 138, 0.5)'

const drawDot: DrawParticle = (ctx, p, scale) => {
  ctx.beginPath()
  ctx.arc(p.x, p.y, p.size * scale, 0, Math.PI * 2)
  ctx.fill()
}

// Drawn as paths rather than text glyphs so notes look the same on every device.
// Each note is one path, so its overlapping parts don't darken.
const drawNote: DrawParticle = (ctx, p, scale, time) => {
  const r = (3.5 + p.size * 1.4) * scale
  const stem = r * 4.5
  const stemWidth = r * 0.32
  const gap = r * 3.6

  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(Math.sin(time / 1800 + p.phase) * 0.2)
  ctx.beginPath()

  const addHead = (x: number): void => {
    ctx.moveTo(x + r * Math.cos(-0.35), r * Math.sin(-0.35))
    ctx.ellipse(x, 0, r, r * 0.72, -0.35, 0, Math.PI * 2)
    ctx.rect(x + r * 0.93 - stemWidth, -stem, stemWidth, stem)
  }

  addHead(0)
  const stemX = r * 0.93

  const shape = p.index % 3
  if (shape === 1) {
    // Eighth note flag
    ctx.moveTo(stemX - stemWidth, -stem)
    ctx.quadraticCurveTo(stemX + r * 0.3, -stem + r * 1.3, stemX + r * 1.3, -stem + r * 1.9)
    ctx.quadraticCurveTo(stemX + r * 1.7, -stem + r * 2.6, stemX + r * 1.1, -stem + r * 3.3)
    ctx.quadraticCurveTo(stemX + r * 1.2, -stem + r * 2.2, stemX - stemWidth, -stem + r * 1.5)
    ctx.closePath()
  } else if (shape === 2) {
    // Beamed pair
    addHead(gap)
    ctx.rect(stemX - stemWidth, -stem, gap + stemWidth, r * 0.8)
  }

  ctx.fill()
  ctx.restore()
}

const CODE_SYMBOLS = ['</>', '{ }', '=>', '( )', ';', '[ ]', '&&', '//', '!=', '#', '++', '||']

const drawCode: DrawParticle = (ctx, p, scale, time) => {
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(Math.sin(time / 1800 + p.phase) * 0.2)
  ctx.fillStyle = CODE_COLOR
  ctx.font = `600 ${(12 + p.size * 4) * scale}px 'JetBrains Mono', monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(CODE_SYMBOLS[p.index % CODE_SYMBOLS.length], 0, 0)
  ctx.restore()
}

const DRAWERS: Array<[ParticleVariant, DrawParticle]> = [
  ['dots', drawDot],
  ['code', drawCode],
  ['notes', drawNote],
]

export function ParticleCanvas({ variant = 'dots', className = '' }: ParticleCanvasProps) {
  const prefersReducedMotion = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const variantRef = useRef(variant)

  useEffect(() => {
    variantRef.current = variant
  }, [variant])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || prefersReducedMotion) return

    // How fully each shape is grown, from 0 to 1; a morph shrinks one while growing another
    const scales: Record<ParticleVariant, number> = { dots: 0, code: 0, notes: 0 }
    scales[variantRef.current] = 1

    // Particle positions are in CSS pixels; the bitmap is scaled for sharp displays.
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let animId = 0

    const draw = (time: number): void => {
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = PARTICLE_COLOR
      particles.forEach((p) => {
        DRAWERS.forEach(([shape, drawShape]) => {
          if (scales[shape] > 0) drawShape(ctx, p, scales[shape], time)
        })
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
        const count = Math.min(40, Math.max(12, Math.round((nextWidth * nextHeight) / 20000)))
        particles = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * nextWidth,
          y: Math.random() * nextHeight,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 2 + 0.5,
          index: i,
          phase: Math.random() * Math.PI * 2,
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
      draw(performance.now())
    }

    const animate = (): void => {
      DRAWERS.forEach(([shape]) => {
        const target = variantRef.current === shape ? 1 : 0
        scales[shape] += (target - scales[shape]) * 0.1
        if (Math.abs(target - scales[shape]) < 0.01) scales[shape] = target
      })

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      })
      draw(performance.now())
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
  }, [prefersReducedMotion])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
