import { publicEmail, publicPhone, serviceArea } from '../config'
import type { SiteContent } from '../content'

type FooterProps = {
  t: SiteContent
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_0.8fr] lg:px-8">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-primary">{t.footer.heading}</p>
          <p className="mt-3 max-w-md text-pretty text-sm leading-6 text-on-surface-variant">{t.footer.note}</p>
        </div>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-primary">{t.footer.linksTitle}</p>
          <div className="mt-4 grid gap-2 text-sm font-bold text-on-surface-variant">
            <a href="#services" className="transition hover:text-primary">{t.nav.services}</a>
            <a href="#gallery" className="transition hover:text-primary">{t.nav.gallery}</a>
            <a href="#faq" className="transition hover:text-primary">{t.nav.faq}</a>
            <a href="#estimate" className="transition hover:text-primary">{t.nav.estimate}</a>
          </div>
        </div>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-primary">{t.footer.contactTitle}</p>
          <div className="mt-4 grid gap-2 text-sm font-bold text-on-surface-variant">
            <a href={`tel:${publicPhone}`} className="transition hover:text-primary">{publicPhone}</a>
            <a href={`mailto:${publicEmail}`} className="transition hover:text-primary">{publicEmail}</a>
            <span>{serviceArea}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-outline-variant bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>{t.footer.copyright}</span>
          <span>{t.serviceAreaHighlight}</span>
        </div>
      </div>
    </footer>
  )
}
