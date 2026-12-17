import type { City } from '../data/content'

const numerals = ['一', '二', '三']

export default function TravelTip({ city }: { city: City }) {
  const { tip } = city
  return (
    <section
      id="tip"
      aria-labelledby="tip-title"
      className="relative isolate bg-tint px-5 pt-28 pb-24 sm:px-8 md:pb-32"
    >
      {/* The city's traditional pattern, fading into the section. */}
      <div
        aria-hidden="true"
        className="city-pattern absolute inset-x-0 top-0 -z-10 h-40 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="mx-auto max-w-4xl">
        <p className="mx-auto max-w-md text-center leading-relaxed text-pretty text-muted">
          Every shrine visit can end with an <em>omikuji</em>, a paper fortune drawn at random.
          Here is yours.
        </p>

        {/* Omikuji: a printed paper fortune slip, with the fortune in a band of the city's accent colour. */}
        <article className="mt-10 flex flex-col overflow-hidden rounded-card bg-paper shadow-paper ring-1 ring-line md:flex-row">
          <div className="flex items-center justify-between gap-4 bg-accent px-6 py-4 text-washi md:flex-col md:justify-center md:px-7 md:py-10">
            <p lang="ja" className="font-mincho text-3xl leading-none md:text-5xl md:[writing-mode:vertical-rl]">
              大吉
            </p>
            <p className="text-xs text-washi/80 md:mt-6 md:[writing-mode:vertical-rl]">
              Daikichi · Great blessing
            </p>
          </div>

          <div className="m-2 flex-1 rounded-card border border-dashed border-line p-6 sm:m-3 sm:p-10">
            <p className="text-sm text-muted">Tip for first-time visitors in {city.name}</p>
            <h2
              id="tip-title"
              className="mt-2 font-display text-3xl leading-tight text-balance sm:text-5xl"
            >
              {tip.title}
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-pretty text-sumi/80">
              {tip.body}
            </p>

            <ol className="mt-8 border-t border-line">
              {tip.steps.map((step, i) => (
                <li key={step} className="flex gap-5 border-b border-line py-4">
                  <span aria-hidden="true" className="w-6 shrink-0 font-mincho text-lg text-accent">
                    {numerals[i]}
                  </span>
                  <p className="leading-relaxed text-sumi/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </section>
  )
}
