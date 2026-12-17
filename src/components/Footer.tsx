import { ArrowUp } from 'lucide-react'
import Hanko from './Hanko'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-washi px-5 pt-16 pb-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <div className="flex items-center gap-3">
            <Hanko />
            <p className="font-mincho text-xl">
              Tabiji{' '}
              <span lang="ja" className="text-sm text-muted">
                旅路
              </span>
            </p>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            A calm guide to Japan for first-time visitors: Kyoto, Tokyo and Osaka.
          </p>
          <a href="#top" className="mt-6 inline-flex items-center gap-2 text-sm">
            <ArrowUp className="size-4" aria-hidden="true" />
            <span className="link-draw pb-0.5">Back to top</span>
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <span>© 2026 Tabiji</span>
          <span lang="ja" className="font-mincho">
            よい旅を · Have a good trip
          </span>
        </div>
      </div>
    </footer>
  )
}
