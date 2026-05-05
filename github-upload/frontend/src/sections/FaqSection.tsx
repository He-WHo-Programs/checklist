import type { ReactNode } from 'react'
import { HelpCircle } from 'lucide-react'
import type { SiteContent } from '../content'

type FaqSectionProps = {
  t: SiteContent
  cta: ReactNode
}

export function FaqSection({ t, cta }: FaqSectionProps) {
  return (
    <section id="faq" className="border-y border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
            <HelpCircle size={18} />
            {t.nav.faq}
          </p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.faqTitle}</h2>
          <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.faqIntro}</p>
          {cta}
        </div>
        <div className="grid gap-3">
          {t.faq.map((item) => (
            <details key={item.question} className="group rounded-lg border border-outline-variant bg-background p-5 shadow-soft">
              <summary className="cursor-pointer list-none text-base font-extrabold marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.question}
                  <span className="shrink-0 text-xl leading-none text-primary transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-pretty text-sm leading-6 text-on-surface-variant">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
