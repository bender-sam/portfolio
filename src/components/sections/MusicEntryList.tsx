import { isUpcoming } from '../../utils'
import type { MusicEntry } from '../../types'

interface MusicEntryListProps {
  entries: MusicEntry[]
}

const boxClasses = 'block h-full rounded-xl border border-navy-700/50 bg-surface p-5'

function EntryContent({ entry }: { entry: MusicEntry }) {
  return (
    <>
      {entry.date && isUpcoming(entry.date) && (
        <span className="mb-2 inline-block rounded-full border border-accent/30 px-2 py-0.5 font-mono text-xs text-accent">
          Upcoming
        </span>
      )}
      <span className="flex items-start justify-between gap-3 font-display text-base font-semibold text-text-primary">
        {entry.title}
        {entry.url && (
          <svg
            className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-colors duration-200 group-hover:text-accent"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        )}
      </span>
      {entry.detail && (
        <span className="mt-1 block font-body text-sm font-medium text-accent">{entry.detail}</span>
      )}
      {entry.note && (
        <span className="mt-2 block font-body text-sm leading-relaxed text-text-secondary">
          {entry.note}
        </span>
      )}
    </>
  )
}

export function MusicEntryList({ entries }: MusicEntryListProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.detail}`}>
          {entry.url ? (
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group ${boxClasses} transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover`}
            >
              <EntryContent entry={entry} />
            </a>
          ) : (
            <div className={boxClasses}>
              <EntryContent entry={entry} />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
