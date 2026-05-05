import type { ReactNode } from 'react'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import type { SiteContent } from '../content'

type PromiseSectionProps = {
  t: SiteContent
  cta: ReactNode
}

export function PromiseSection({ t, cta }: PromiseSectionProps) {
  return (
    <section id="promise" className="border-y border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
            <ShieldCheck size={18} />
            {t.nav.promise}
          </p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.promiseTitle}</h2>
          <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.promiseIntro}</p>
          {cta}
        </div>
        <div className="grid gap-4">
          {t.promisePoints.map((point) => (
            <div key={point} className="flex gap-3 rounded-lg border border-outline-variant bg-background p-5 shadow-soft">
              <CheckCircle2 className="mt-1 shrink-0 text-secondary" size={22} />
              <p className="text-pretty leading-7 text-on-surface-variant">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
