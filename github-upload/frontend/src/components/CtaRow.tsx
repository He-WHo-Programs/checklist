import { ArrowRight, Phone } from 'lucide-react'
import { publicPhone } from '../config'
import type { SiteContent } from '../content'

type CtaRowProps = {
  t: SiteContent
}

export function CtaRow({ t }: CtaRowProps) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href="#estimate"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-bold text-on-secondary shadow-soft transition hover:-translate-y-0.5 hover:bg-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {t.cta.estimate}
        <ArrowRight size={18} />
      </a>
      <a
        href={`tel:${publicPhone}`}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-primary bg-transparent px-5 py-3 text-sm font-bold text-primary shadow-soft transition hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Phone size={18} />
        {t.cta.call}
      </a>
    </div>
  )
}
