import { SectionWrapper } from '../ui'
import { MusicEntryList } from './MusicEntryList'
import { creditGroups, imdbUrl } from '../../data/music'

export function MusicCredits() {
  return (
    <SectionWrapper id="credits">
      <div className="mb-12 flex flex-wrap items-center gap-x-5 gap-y-3">
        <h2 className="font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
          Recording credits
        </h2>
        <a
          href={imdbUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View my IMDb page"
          className="rounded-lg border border-accent/30 bg-navy-950 px-4 py-1.5 font-body text-sm font-medium text-accent transition-colors duration-200 hover:border-accent/60 hover:bg-surface-hover"
        >
          IMDb
        </a>
      </div>

      <div className="space-y-14">
        {creditGroups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-5 font-display text-xl font-semibold text-text-primary">
              {group.category}
            </h3>
            <MusicEntryList entries={group.credits} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
