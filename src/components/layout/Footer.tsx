import { socialLinks } from '../../data/navigation'
import { getYear } from '../../utils'

export function Footer() {
  return (
    <footer className="border-t border-navy-700/30 px-8 py-12 md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <p className="font-body text-sm text-text-muted">
          &copy; {getYear()} Samuel Bender. Built with React & TypeScript.
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target={link.url.startsWith('mailto') ? undefined : '_blank'}
              rel={link.url.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              aria-label={`Visit ${link.platform}`}
              className="text-text-muted transition-colors duration-200 hover:text-accent"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={link.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
