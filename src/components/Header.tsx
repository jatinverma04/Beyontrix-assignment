import type { MouseEvent } from 'react'
import { cities, type CityId } from '../data/content'
import Hanko from './Hanko'

const sections = [
  { href: '#highlights', label: 'Highlights' },
  { href: '#tip', label: 'Travel tip' },
]

type Props = { current: CityId; onSelect: (id: CityId) => void }

export default function Header({ current, onSelect }: Props) {
  // Real links (?city=…) so cities can be shared and opened in a new tab; plain clicks switch in place.
  const handleClick = (e: MouseEvent<HTMLAnchorElement>, id: CityId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onSelect(id)
  }

  return (
    <header className="border-b border-line/80 bg-washi/85 backdrop-blur-lg md:sticky md:top-0 md:z-40">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-8 md:h-16 md:flex-nowrap md:py-0"
      >
        <a href="#top" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Hanko />
          <span className="font-mincho text-[17px] leading-none whitespace-nowrap sm:text-lg">
            Tabiji
            <span lang="ja" className="ml-1.5 text-xs text-muted">
              旅路
            </span>
          </span>
        </a>

        <ul
          aria-label="Choose a city"
          className="order-last grid w-full grid-cols-3 rounded-full bg-washi-deep p-1 md:order-none md:flex md:w-auto"
        >
          {cities.map((city) => {
            const active = city.id === current
            return (
              <li key={city.id}>
                <a
                  href={`?city=${city.id}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleClick(e, city.id)}
                  className={`flex items-center justify-center gap-2 rounded-full px-4 py-1.5 text-sm whitespace-nowrap transition-colors duration-300 ${
                    active ? 'bg-paper shadow-paper' : 'text-sumi/70 hover:text-sumi'
                  }`}
                >
                  <span
                    lang="ja"
                    className={`font-mincho transition-colors duration-300 ${active ? 'text-accent' : ''}`}
                  >
                    {city.kanji}
                  </span>
                  {city.name}
                </a>
              </li>
            )
          })}
        </ul>

        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {sections.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-draw pb-0.5">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
