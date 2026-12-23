import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { navItems } from '../../data/navigation'
import { useScrollSpy, useReducedMotion } from '../../hooks'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const currentPath = pathname.replace(/\/*$/, '/')
  const onHome = currentPath === '/'
  const activeId = useScrollSpy(
    onHome
      ? navItems.filter((item) => item.href.startsWith('#')).map((item) => item.href.slice(1))
      : [],
    120,
  )

  const isItemActive = (href: string): boolean =>
    href.startsWith('#') ? activeId === href.slice(1) : currentPath === href

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Section items are links to the home page, so they also work from other pages
  const linkTarget = (href: string): string => (href.startsWith('#') ? `/${href}` : href)

  const handleNavClick = (e: React.MouseEvent, href: string): void => {
    // Leave "open in new tab" clicks to the browser
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    setMobileOpen(false)

    // Already on the right page: scroll there instead of navigating
    const behavior = prefersReducedMotion ? 'auto' : 'smooth'
    if (href === currentPath) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior })
    } else if (onHome && href.startsWith('#')) {
      e.preventDefault()
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior })
    }
  }

  return (
    <nav className="fixed top-0 right-0 left-0 z-50" aria-label="Main navigation">
      {/* The blur lives on its own layer: backdrop-filter on <nav> would trap the
          fixed mobile drawer inside the navbar instead of the viewport. */}
      <div
        className={`absolute inset-0 -z-10 border-b transition-all duration-300 ${
          scrolled
            ? 'border-navy-700/50 bg-navy-950/80 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4 md:px-12 lg:px-16">
        <a
          href="/"
          className="relative z-50 font-display text-xl font-bold text-text-primary"
          aria-label="Home"
          onClick={(e) => {
            e.preventDefault()
            setMobileOpen(false)
            if (!onHome) {
              navigate('/')
              return
            }
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
          }}
        >
          <span className="text-accent">&lt;</span>
          SB
          <span className="text-accent">/&gt;</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex" role="list">
          {navItems.map((item) => {
            const isActive = isItemActive(item.href)
            return (
              <li key={item.href}>
                <Link
                  to={linkTarget(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative inline-block font-body text-sm transition-colors duration-200 ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  }`}
                  aria-label={`Navigate to ${item.label}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 h-0.5 w-full bg-accent"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <motion.span
            className="block h-0.5 w-6 bg-text-primary"
            animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          />
          <motion.span
            className="block h-0.5 w-6 bg-text-primary"
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span
            className="block h-0.5 w-6 bg-text-primary"
            animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          />
        </button>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 touch-none bg-navy-950 md:hidden"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={linkTarget(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-display text-2xl text-text-primary transition-colors hover:text-accent"
                  aria-label={`Navigate to ${item.label}`}
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
