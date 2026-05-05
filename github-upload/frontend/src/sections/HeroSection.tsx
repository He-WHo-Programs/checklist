import type { ReactNode } from 'react'
import { approvedRemodelingAssets } from '../assets/approved-remodeling-assets'
import type { SiteContent } from '../content'

type HeroSectionProps = {
  t: SiteContent
  cta: ReactNode
}

export function HeroSection({ t, cta }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:py-20 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t.hero.eyebrow}</p>
          <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-normal sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-on-surface-variant">{t.hero.subtitle}</p>
          {cta}
        </div>
        <div className="min-h-[340px] overflow-hidden rounded-lg bg-primary shadow-panel md:min-h-[420px]" aria-label="Approved remodeling project visual assets">
          <div className="grid h-full grid-cols-2">
            <img className="h-full w-full object-cover" src={approvedRemodelingAssets.heroBefore} alt="" />
            <div className="grid grid-rows-2">
              <img className="h-full w-full object-cover" src={approvedRemodelingAssets.heroAfter} alt="" />
              <img className="h-full w-full object-cover" src={approvedRemodelingAssets.kitchenAfter} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
