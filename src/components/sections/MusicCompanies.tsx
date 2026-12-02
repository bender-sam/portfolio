import { SectionWrapper } from '../ui'
import { companies } from '../../data/music'

export function MusicCompanies() {
  return (
    <SectionWrapper id="recorded-for">
      <h2 className="mb-8 font-display text-3xl leading-normal font-bold text-text-primary md:text-4xl">
        Recorded for
      </h2>
      <ul
        className="flex flex-wrap items-center gap-x-8 gap-y-4 md:gap-x-12 md:gap-y-8"
        role="list"
      >
        {companies.map((company) => (
          <li
            key={company}
            className="font-display text-xl font-semibold text-text-secondary md:text-2xl"
          >
            {company}
          </li>
        ))}
      </ul>
    </SectionWrapper>
  )
}
