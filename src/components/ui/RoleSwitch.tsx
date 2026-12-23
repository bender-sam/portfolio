import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

interface RoleSwitchProps {
  active: 'engineer' | 'musician'
  musicianLabel: string
  /** Called with true while the other role is hovered or focused. */
  onPreview?: (previewing: boolean) => void
}

function CodeIcon() {
  return (
    <span className="font-mono text-base text-accent" aria-hidden="true">
      &lt;/&gt;
    </span>
  )
}

function NoteIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-accent"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M9 3v11.6A3.5 3.5 0 1 0 11 17.7V7.6l8-1.7v6.7a3.5 3.5 0 1 0 2 3.1V.8L9 3z" />
    </svg>
  )
}

export function RoleSwitch({ active, musicianLabel, onPreview }: RoleSwitchProps) {
  const engineer = { label: 'Senior Software Engineer', to: '/', Icon: CodeIcon }
  const musician = { label: musicianLabel, to: '/music/', Icon: NoteIcon }
  const [current, other] = active === 'engineer' ? [engineer, musician] : [musician, engineer]

  // Both pages put this link in about the same spot, so after a click the cursor is
  // already on the new page's link. Wait until it has been elsewhere before previewing.
  const linkRef = useRef<HTMLAnchorElement>(null)
  const hasBeenOutside = useRef(false)

  useEffect(() => {
    const handleMove = (e: PointerEvent): void => {
      if (linkRef.current?.contains(e.target as Node)) return
      hasBeenOutside.current = true
      window.removeEventListener('pointermove', handleMove)
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return (
    <span className="flex flex-col items-center justify-center gap-x-3 gap-y-2 md:flex-row">
      <span>{current.label}</span>
      <span className="text-base md:text-lg">&amp;</span>
      <Link
        ref={linkRef}
        to={other.to}
        onPointerEnter={() => {
          if (hasBeenOutside.current) onPreview?.(true)
        }}
        onPointerLeave={() => onPreview?.(false)}
        onFocus={() => onPreview?.(true)}
        onBlur={() => onPreview?.(false)}
        className="group inline-flex items-center gap-2 text-base transition-colors duration-200 hover:text-accent md:text-lg"
      >
        <span className="underline decoration-accent/50 decoration-2 underline-offset-8 transition-colors duration-200 group-hover:decoration-accent">
          {other.label}
        </span>
        <span className="inline-flex transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-12">
          <other.Icon />
        </span>
      </Link>
    </span>
  )
}
