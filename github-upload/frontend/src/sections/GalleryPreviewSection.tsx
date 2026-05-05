import { ArrowRight } from 'lucide-react'
import type { SiteContent } from '../content'
import { galleryProjects } from '../data/gallery'

type GalleryPreviewSectionProps = {
  t: SiteContent
  onOpenGallery: () => void
}

export function GalleryPreviewSection({ t, onOpenGallery }: GalleryPreviewSectionProps) {
  return (
    <section id="gallery" className="border-y border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.galleryTitle}</h2>
          <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.galleryIntro}</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {galleryProjects.slice(0, 3).map((project) => (
            <article key={project.title.en} className="overflow-hidden rounded-lg border border-outline-variant shadow-soft">
              <div className="grid aspect-[4/3] grid-cols-2">
                <div className="relative flex items-end overflow-hidden p-3">
                  <img className="absolute inset-0 h-full w-full object-cover" src={project.beforeImage} alt="" />
                  <span className="rounded bg-surface-container-lowest px-2 py-1 text-xs font-extrabold shadow-sm">{t.galleryBefore}</span>
                </div>
                <div className="relative flex items-end overflow-hidden p-3">
                  <img className="absolute inset-0 h-full w-full object-cover" src={project.afterImage} alt="" />
                  <span className="rounded bg-surface-container-lowest px-2 py-1 text-xs font-extrabold shadow-sm">{t.galleryAfter}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <button
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-bold text-on-secondary shadow-soft transition hover:-translate-y-0.5 hover:bg-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={onOpenGallery}
          type="button"
        >
          {t.galleryMore}
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  )
}
