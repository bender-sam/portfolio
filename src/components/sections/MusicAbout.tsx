import { SectionWrapper } from '../ui'
import { bio } from '../../data/music'

export function MusicAbout() {
  return (
    <SectionWrapper id="music-about">
      <h2 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
        About
      </h2>
      <div className="space-y-4 rounded-xl border border-navy-700/50 bg-surface p-6 font-body text-base leading-relaxed text-text-secondary md:p-8 md:text-lg">
        {bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </SectionWrapper>
  )
}
