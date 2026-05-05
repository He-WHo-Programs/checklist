import { ArrowLeft, ArrowRight, Images } from 'lucide-react'
import type { SiteContent } from '../content'
import { galleryCategories, galleryProjects } from '../data/gallery'
import type { GalleryCategory, Language } from '../types'
import { Footer } from '../components/Footer'
import { GalleryHeader } from '../components/GalleryHeader'

type GalleryPageProps = {
  t: SiteContent
  language: Language
  galleryFilter: GalleryCategory
  onFilterChange: (category: GalleryCategory) => void
  onHome: (anchor?: string) => void
  onLanguageChange: (language: Language) => void
}

export function GalleryPage({ t, language, galleryFilter, onFilterChange, onHome, onLanguageChange }: GalleryPageProps) {
  const filteredGalleryProjects = galleryFilter === 'all'
    ? galleryProjects
    : galleryProjects.filter((project) => project.category === galleryFilter)

  return (
    <main className="min-h-screen bg-background text-on-surface">
      <GalleryHeader t={t} language={language} onHome={() => onHome()} onLanguageChange={onLanguageChange} />

      <section className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <button
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-on-surface sm:hidden"
            onClick={() => onHome()}
            type="button"
          >
            <ArrowLeft size={16} />
            {t.galleryPage.back}
          </button>
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
            <Images size={18} />
            {t.galleryPage.eyebrow}
          </p>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
                {t.galleryPage.title}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-on-surface-variant">{t.galleryPage.intro}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {galleryCategories.map((category) => {
                const label = category === 'all' ? t.galleryPage.all : t.galleryPage.categories[category]
                return (
                  <button
                    key={category}
                    className={`min-h-11 rounded-md border px-5 py-2 text-sm font-extrabold shadow-soft transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      galleryFilter === category
                        ? 'border-secondary bg-secondary text-on-secondary'
                        : 'border-outline-variant bg-background text-on-surface hover:border-primary hover:text-primary'
                    }`}
                    onClick={() => onFilterChange(category)}
                    type="button"
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8">
          {filteredGalleryProjects.map((project, index) => (
            <article
              key={`${project.category}-${project.title.en}`}
              className={`grid overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-panel lg:grid-cols-[1.1fr_0.9fr] ${
                index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
              }`}
            >
              <div className="grid min-h-[300px] grid-cols-2 bg-primary sm:min-h-[380px]">
                <div className="relative flex items-end overflow-hidden p-4">
                  <img className="absolute inset-0 h-full w-full object-cover" src={project.beforeImage} alt="" />
                  <span className="rounded bg-surface-container-lowest px-3 py-1 text-xs font-extrabold text-on-surface shadow-soft">{t.galleryBefore}</span>
                </div>
                <div className="relative flex items-end overflow-hidden p-4">
                  <img className="absolute inset-0 h-full w-full object-cover" src={project.afterImage} alt="" />
                  <span className="rounded bg-surface-container-lowest px-3 py-1 text-xs font-extrabold text-on-surface shadow-soft">{t.galleryAfter}</span>
                </div>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                    {t.galleryPage.categories[project.category]} / {project.location}
                  </p>
                  <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight">{project.title[language]}</h2>
                  <p className="mt-4 text-pretty leading-7 text-on-surface-variant">{project.description[language]}</p>
                </div>
                <button
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-bold text-on-primary shadow-soft transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onClick={() => onHome('estimate')}
                  type="button"
                >
                  {t.galleryPage.cta}
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer t={t} />
    </main>
  )
}
