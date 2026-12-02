import { SectionWrapper } from '../ui'
import { MusicEntryList } from './MusicEntryList'
import { education, performances, performanceVideos } from '../../data/music'

export function MusicExperience() {
  return (
    <>
      {performances.length > 0 && (
        <SectionWrapper id="performances">
          <h2 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
            Artists, Ensembles &amp; Live Performances
          </h2>
          <MusicEntryList entries={performances} />

          {performanceVideos.map((video) => (
            <div
              key={video.embedUrl}
              className="mt-4 grid items-center gap-6 rounded-xl border border-navy-700/50 bg-surface p-5 md:grid-cols-2"
            >
              <iframe
                src={video.embedUrl}
                title={`Video: ${video.title}`}
                className="aspect-video w-full rounded-lg"
                loading="lazy"
                allow="encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <div>
                <h3 className="font-display text-xl font-semibold text-text-primary">
                  {video.title}
                </h3>
                <p className="mt-1 font-body text-base font-medium text-accent">{video.detail}</p>
                <p className="mt-2 font-body text-base text-text-secondary">{video.note}</p>
                {video.url && (
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-body text-sm font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
                  >
                    Watch on YouTube
                  </a>
                )}
              </div>
            </div>
          ))}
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
