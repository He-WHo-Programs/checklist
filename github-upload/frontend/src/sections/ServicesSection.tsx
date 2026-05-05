import type { ReactNode } from 'react'
import { Bath, Brush, Building2, CheckCircle2, DoorOpen, Hammer, Ruler, Wrench } from 'lucide-react'
import type { SiteContent } from '../content'

const serviceIcons = [Wrench, DoorOpen, Hammer, Brush, Bath, Ruler, Building2]

type ServicesSectionProps = {
  t: SiteContent
  cta: ReactNode
}

export function ServicesSection({ t, cta }: ServicesSectionProps) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.servicesTitle}</h2>
        <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.servicesIntro}</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.map((service, index) => {
          const Icon = serviceIcons[index]
          return (
            <article key={service} className="group flex min-h-[190px] flex-col rounded-lg border border-outline-variant bg-surface-container-lowest p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary hover:shadow-panel">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary-fixed text-primary transition group-hover:bg-primary group-hover:text-on-primary">
                  <Icon size={25} />
                </span>
                <span className="text-xs font-extrabold text-outline">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-snug text-on-surface">{service}</h3>
              <p className="mt-3 text-pretty text-sm leading-6 text-on-surface-variant">{t.serviceDescriptions[index]}</p>
            </article>
          )
        })}
      </div>
      <div className="mt-14 max-w-2xl">
        <h3 className="text-2xl font-extrabold leading-tight">{t.serviceGroupsTitle}</h3>
        <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.serviceGroupsIntro}</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.serviceGroups.map((group) => (
          <article key={group.title} className="rounded-lg border border-outline-variant bg-surface-container-lowest p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary hover:shadow-panel">
            <h4 className="text-lg font-extrabold leading-snug text-primary">{group.title}</h4>
            <ul className="mt-4 grid gap-2.5 text-sm leading-6 text-on-surface-variant">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-secondary" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {cta}
    </section>
  )
}
