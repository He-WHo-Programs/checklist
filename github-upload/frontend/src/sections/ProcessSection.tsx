import { ClipboardCheck } from 'lucide-react'
import type { SiteContent } from '../content'

type ProcessSectionProps = {
  t: SiteContent
}

export function ProcessSection({ t }: ProcessSectionProps) {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
          <ClipboardCheck size={18} />
          {t.nav.process}
        </p>
        <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.processTitle}</h2>
        <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.processIntro}</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {t.processSteps.map((step, index) => (
          <article key={step.title} className="rounded-lg border border-outline-variant bg-surface-container-lowest p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-panel">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-on-primary">
              {index + 1}
            </span>
            <h3 className="mt-4 text-base font-extrabold leading-snug">{step.title}</h3>
            <p className="mt-3 text-pretty text-sm leading-6 text-on-surface-variant">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
