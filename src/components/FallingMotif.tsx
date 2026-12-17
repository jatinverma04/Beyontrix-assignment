import type { CSSProperties, ReactNode } from 'react'
import type { CityId } from '../data/content'

// Fixed values (not random) so the layout is identical on every render.
const drift = [
  { x: '6%', size: 14, duration: 13, delay: 0, sway: '60px' },
  { x: '18%', size: 10, duration: 16, delay: 4, sway: '-40px' },
  { x: '31%', size: 12, duration: 12, delay: 7, sway: '50px' },
  { x: '44%', size: 9, duration: 18, delay: 2, sway: '-70px' },
  { x: '57%', size: 13, duration: 14, delay: 9, sway: '40px' },
  { x: '68%', size: 11, duration: 15, delay: 5, sway: '-50px' },
  { x: '79%', size: 15, duration: 12, delay: 1, sway: '70px' },
  { x: '90%', size: 10, duration: 17, delay: 8, sway: '-60px' },
]

// Kyoto: a sakura petal with its notched tip. Tokyo: a ginkgo leaf. Osaka: a five-petal ume blossom.
const shapes: Record<CityId, ReactNode> = {
  kyoto: <path d="M12 22C4.5 15.5 4 7 8.5 2.5L12 5.5l3.5-3C20 7 19.5 15.5 12 22Z" />,
  tokyo: (
    <>
      <path d="M12 14.5C7 14 2.5 10.5 3 4c3 1.6 6 1.4 8.2-.8l.8 2.3.8-2.3C15 5.4 18 5.6 21 4c.5 6.5-4 10-9 10.5Z" />
      <path d="M12 14.5V22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  osaka: (
    <>
      <circle cx="12" cy="6.5" r="4.6" />
      <circle cx="17.2" cy="10.3" r="4.6" />
      <circle cx="15.2" cy="16.5" r="4.6" />
      <circle cx="8.8" cy="16.5" r="4.6" />
      <circle cx="6.8" cy="10.3" r="4.6" />
      <circle cx="12" cy="12" r="2" className="fill-paper" />
    </>
  ),
}

export default function FallingMotif({ city }: { city: CityId }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {drift.map((d) => (
        <svg
          key={d.x}
          viewBox="0 0 24 24"
          width={d.size}
          height={d.size}
          className="absolute -top-6 animate-[drift-fall_var(--duration)_linear_var(--delay)_infinite] fill-motif text-motif opacity-0"
          style={
            {
              left: d.x,
              '--duration': `${d.duration}s`,
              '--delay': `${d.delay}s`,
              '--sway': d.sway,
            } as CSSProperties
          }
        >
          {shapes[city]}
        </svg>
      ))}
    </div>
  )
}
