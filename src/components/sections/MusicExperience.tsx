import { SectionWrapper } from '../ui'
import { MusicEntryList } from './MusicEntryList'
import { education, performances, recordings } from '../../data/music'

export function MusicExperience() {
  return (
    <>
      {recordings.length > 0 && (
        <SectionWrapper id="listen">
          <h2 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
            Listen
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {recordings.map((recording) => (
              <iframe
                key={recording.embedUrl}
                src={recording.embedUrl}
                title={recording.title}
                className="aspect-video w-full rounded-xl border border-navy-700/50 bg-surface"
                loading="lazy"
                allow="encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ))}
          </div>
        </SectionWrapper>
      )}

      {performances.length > 0 && (
        <SectionWrapper id="performances">
          <h2 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
            Live performance
          </h2>
          <MusicEntryList entries={performances} />
        </SectionWrapper>
      )}

      {education.length > 0 && (
        <SectionWrapper id="education">
          <h2 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
            Education
          </h2>
          <MusicEntryList entries={education} />
        </SectionWrapper>
      )}
    </>
  )
}
