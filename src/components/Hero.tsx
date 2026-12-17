import { ArrowDown } from 'lucide-react'
import type { City, CityId } from '../data/content'
import FallingMotif from './FallingMotif'

// Each city frames its hero photo in a different traditional window and reveals it its own way.
const windows: Record<CityId, { frame: string; photo: string }> = {
  // Marumado: the round window of Kyoto's temples and tea houses, opening from the centre.
  kyoto: { frame: 'rounded-full p-3 sm:p-4', photo: 'aspect-square rounded-full animate-window' },
  // Kakumado: a tall square-cut window that slides open like a shōji screen.
  tokyo: { frame: 'rounded-[4px] p-2.5 sm:p-3', photo: 'aspect-[4/5] rounded-[2px] animate-shoji' },
  // Katōmado: the arched window of castles and Zen halls, revealed from the ground up.
  osaka: {
    frame: 'rounded-t-full rounded-b-[2rem] p-3 sm:p-4',
    photo: 'aspect-[4/5] rounded-t-full rounded-b-[1.4rem] animate-lift',
  },
}

export default function Hero({ city }: { city: City }) {
  const { hero } = city
  const frame = windows[city.id]
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-5 pt-12 pb-20 sm:px-8 md:pt-20 lg:pb-28"
    >
      <FallingMotif city={city.id} />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
        <div className="lg:col-span-7 lg:row-start-1">
          <p className="flex animate-rise items-center gap-3 text-sm text-muted">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            {city.name}, Japan
          </p>
          <h1
            id="hero-title"
            className="mt-6 animate-rise font-display text-5xl leading-(--city-display-leading) text-balance [animation-delay:100ms] sm:text-7xl lg:text-[5.25rem]"
          >
            {hero.title}
          </h1>
          <p className="mt-7 max-w-lg animate-rise text-lg leading-relaxed text-pretty text-muted [animation-delay:200ms]">
            {hero.intro}
          </p>

          <div className="mt-10 flex animate-rise flex-wrap items-center gap-x-8 gap-y-5 [animation-delay:300ms]">
            <a
              href="#highlights"
              className="group inline-flex items-center gap-4 rounded-button bg-sumi py-2 pr-2 pl-6 text-[15px] font-medium text-washi transition-colors duration-300 hover:bg-accent"
            >
              See the highlights
              <span className="flex size-10 items-center justify-center rounded-button bg-tint text-sumi transition-transform duration-300 group-hover:translate-y-0.5">
                <ArrowDown className="size-4" aria-hidden="true" />
              </span>
            </a>
            <a href="#tip" className="link-draw pb-0.5 text-[15px]">
              Read the travel tip
            </a>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none">
          <p
            aria-hidden="true"
            lang="ja"
            className="absolute top-2 -left-2 z-10 font-mincho text-5xl leading-none text-accent [writing-mode:vertical-rl] sm:-left-6 sm:text-6xl"
          >
            {city.kanji}
          </p>
          <div className={`bg-washi-deep shadow-paper ring-1 ring-line ${frame.frame}`}>
            <div className={`overflow-hidden bg-line [animation-delay:150ms] ${frame.photo}`}>
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                width={hero.image.width}
                height={hero.image.height}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <figcaption className="mt-5 text-center text-sm text-muted">{hero.caption}</figcaption>
        </figure>

        <dl className="grid animate-rise self-start border-t border-line [animation-delay:400ms] sm:grid-cols-3 lg:col-span-7 lg:row-start-2">
          {hero.facts.map((fact) => (
            <div
              key={fact.label}
              className="border-b border-line py-4 sm:border-b-0 sm:py-5 sm:pr-6 sm:not-first:border-l sm:not-first:pl-6"
            >
              <dt className="text-xs text-muted">{fact.label}</dt>
              <dd className="mt-1 font-display text-[17px]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
