import { CheckCircle2 } from 'lucide-react'
import type { SiteContent } from '../content'

type TrustStripProps = {
  t: SiteContent
}

export function TrustStrip({ t }: TrustStripProps) {
  return (
    <section className="border-b border-outline-variant bg-background">
      <div className="mx-auto grid max-w-6xl gap-3 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {t.trust.map((item) => (
          <div key={item} className="flex min-h-12 items-center gap-2 rounded-md bg-surface-container-lowest/60 px-3 text-sm font-bold text-on-surface">
            <CheckCircle2 className="text-secondary" size={19} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
