import { Handshake } from 'lucide-react'
import type { SiteContent } from '../content'

type PartnershipsSectionProps = {
  t: SiteContent
}

export function PartnershipsSection({ t }: PartnershipsSectionProps) {
  return (
    <section id="partnerships" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
          <Handshake size={18} />
          {t.nav.partnerships}
        </p>
        <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.partnershipsTitle}</h2>
        <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.partnershipsIntro}</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.partnerships.map((partnership) => (
          <article key={partnership.title} className="rounded-lg border border-outline-variant bg-surface-container-lowest p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-panel">
            <Handshake className="text-secondary" size={28} />
            <h3 className="mt-4 text-lg font-extrabold leading-snug">{partnership.title}</h3>
            <p className="mt-3 text-pretty text-sm leading-6 text-on-surface-variant">{partnership.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
