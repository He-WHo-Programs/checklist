import type { SiteContent } from '../content'
import type { Language } from '../types'
import { LanguageToggle } from './LanguageToggle'

type HomeHeaderProps = {
  t: SiteContent
  language: Language
  onLanguageChange: (language: Language) => void
}

export function HomeHeader({ t, language, onLanguageChange }: HomeHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-outline-variant bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="text-sm font-extrabold tracking-normal text-on-surface sm:text-base">
          C&F Remodeling
        </a>
        <nav className="hidden items-center gap-4 text-xs font-semibold text-on-surface-variant lg:flex xl:text-sm">
          <a href="#services" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.services}
          </a>
          <a href="#promise" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.promise}
          </a>
          <a href="#process" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.process}
          </a>
          <a href="#partnerships" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.partnerships}
          </a>
          <a href="#gallery" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.gallery}
          </a>
          <a href="#faq" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.faq}
          </a>
          <a href="#estimate" className="transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t.nav.estimate}
          </a>
        </nav>
        <LanguageToggle language={language} onChange={onLanguageChange} />
      </div>
    </header>
  )
}
