import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import TravelTip from './components/TravelTip'
import { findCity, type CityId } from './data/content'

const cityFromUrl = () => findCity(new URLSearchParams(window.location.search).get('city'))

export default function App() {
  const [city, setCity] = useState(cityFromUrl)

  // Back and forward buttons move between cities, like separate pages.
  useEffect(() => {
    const onPopState = () => setCity(cityFromUrl())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = `${city.name} for first-time visitors · Tabiji`
  }, [city])

  const selectCity = (id: CityId) => {
    if (id === city.id) return
    window.history.pushState(null, '', `?city=${id}`)
    setCity(findCity(id))
    window.scrollTo({ top: 0 })
  }

  return (
    <div data-city={city.id}>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-sumi px-4 py-2 text-sm text-washi focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header current={city.id} onSelect={selectCity} />
      {/* Keyed by city so entrance animations replay on every switch. */}
      <main id="main" key={city.id}>
        <Hero city={city} />
        <Highlights city={city} />
        <TravelTip city={city} />
      </main>
      <Footer />
    </div>
  )
}
