import { MapPin } from 'lucide-react'
import type { SiteContent } from '../content'

type ServiceAreaSectionProps = {
  t: SiteContent
}

export function ServiceAreaSection({ t }: ServiceAreaSectionProps) {
  return (
    <section id="service-area" className="border-y border-outline-variant bg-primary text-on-primary">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-[0.7fr_1.3fr] md:items-center lg:px-8">
        <div className="flex items-center gap-3">
          <MapPin className="text-inverse-primary" size={34} />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">{t.serviceAreaTitle}</p>
            <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.serviceAreaHighlight}</h2>
          </div>
        </div>
        <p className="text-pretty text-lg leading-8 text-on-primary/80">{t.serviceAreaIntro}</p>
      </div>
    </section>
  )
}
