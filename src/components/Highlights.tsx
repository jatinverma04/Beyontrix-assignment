import type { City } from '../data/content'

const numerals = ['一', '二', '三']

// Alternate sides on desktop: photo spans 9 of 12 columns, the card overlaps its inner edge.
const placement = [
  { photo: 'lg:col-start-1 lg:col-end-10', card: 'lg:col-start-8 lg:col-end-13' },
  { photo: 'lg:col-start-4 lg:col-end-13', card: 'lg:col-start-1 lg:col-end-6' },
]

export default function Highlights({ city }: { city: City }) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className="border-t border-line bg-paper px-5 py-24 sm:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex gap-5 lg:col-span-7">
            <p
              aria-hidden="true"
              lang="ja"
              className="font-mincho text-lg leading-none text-accent [writing-mode:vertical-rl]"
            >
              見どころ
            </p>
            <div>
              <p className="text-sm text-muted">Highlights</p>
              <h2
                id="highlights-title"
                className="mt-3 font-display text-4xl leading-tight text-balance sm:text-6xl"
              >
                Three places to start.
              </h2>
            </div>
          </div>
          <p className="max-w-md leading-relaxed text-pretty text-muted lg:col-span-5 lg:justify-self-end">
            {city.highlightsIntro}
          </p>
        </div>

        <ol className="mt-16 space-y-20 md:mt-24 lg:space-y-36">
          {city.highlights.map((place, i) => {
            const side = placement[i % 2]
            return (
              <li key={place.name}>
                <article className="group grid lg:grid-cols-12 lg:items-end">
                  <figure className={`overflow-hidden rounded-card bg-washi-deep lg:row-start-1 ${side.photo}`}>
                    <img
                      src={place.image.src}
                      srcSet={place.image.srcSet}
                      sizes="(min-width: 1024px) 75vw, 100vw"
                      alt={place.image.alt}
                      width={place.image.width}
                      height={place.image.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] sm:aspect-[16/9]"
                    />
                  </figure>

                  {/* Washi card overlapping the photo, with the kanji name set vertically like a book spine. */}
                  <div
                    className={`relative z-10 mx-3 -mt-14 flex rounded-card bg-paper shadow-paper ring-1 ring-line sm:mx-8 sm:-mt-20 lg:row-start-1 lg:mx-0 lg:mt-0 lg:-mb-14 ${side.card}`}
                  >
                    <div className="flex-1 p-6 sm:p-8">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex size-10 items-center justify-center rounded-stamp bg-accent font-mincho text-lg text-washi shadow-[inset_0_0_0_2px_rgb(248_243_238/0.35)]"
                        >
                          {numerals[i]}
                        </span>
                        <p className="text-sm text-muted">{place.area}</p>
                      </div>
                      <p lang="ja" className="mt-5 font-mincho text-sm tracking-[0.15em] text-accent sm:hidden">
                        {place.kanji}
                      </p>
                      <h3 className="mt-2 font-display sm:mt-5 text-3xl leading-tight text-balance sm:text-[2.5rem]">
                        {place.name}
                      </h3>
                      <p className="mt-4 text-[17px] leading-relaxed text-pretty text-sumi/80">
                        {place.description}
                      </p>
                      <dl className="mt-6 grid grid-cols-2 border-t border-line pt-4 text-sm">
                        <div>
                          <dt className="text-xs text-muted">Time needed</dt>
                          <dd className="mt-1">{place.duration}</dd>
                        </div>
                        <div className="border-l border-line pl-4">
                          <dt className="text-xs text-muted">Best time</dt>
                          <dd className="mt-1">{place.bestTime}</dd>
                        </div>
                      </dl>
                    </div>
                    <p
                      lang="ja"
                      className="hidden border-l border-line px-4 py-8 font-mincho text-2xl tracking-[0.2em] text-accent [writing-mode:vertical-rl] sm:block"
                    >
                      {place.kanji}
                    </p>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
