import { ArrowLeft } from 'lucide-react'
import type { SiteContent } from '../content'
import type { Language } from '../types'
import { LanguageToggle } from './LanguageToggle'

type GalleryHeaderProps = {
  t: SiteContent
  language: Language
  onHome: () => void
  onLanguageChange: (language: Language) => void
}

export function GalleryHeader({ t, language, onHome, onLanguageChange }: GalleryHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-outline-variant bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          className="text-left text-sm font-extrabold tracking-normal text-on-surface sm:text-base"
          onClick={onHome}
          type="button"
        >
          C&F Remodeling
        </button>
        <div className="flex items-center gap-3">
          <button
            className="hidden items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2 text-sm font-bold text-on-surface shadow-soft transition hover:border-primary hover:text-primary sm:inline-flex"
            onClick={onHome}
            type="button"
          >
            <ArrowLeft size={16} />
            {t.galleryPage.back}
          </button>
          <LanguageToggle language={language} onChange={onLanguageChange} />
        </div>
      </div>
    </header>
  )
}
