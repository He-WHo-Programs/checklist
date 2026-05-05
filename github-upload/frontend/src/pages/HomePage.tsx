import type { FormEvent, ReactNode } from 'react'
import type { SiteContent } from '../content'
import { Footer } from '../components/Footer'
import { HomeHeader } from '../components/HomeHeader'
import type { FormErrors, FormState, FormStatus, Language, UpdateForm } from '../types'
import { EstimateSection } from '../sections/EstimateSection'
import { FaqSection } from '../sections/FaqSection'
import { GalleryPreviewSection } from '../sections/GalleryPreviewSection'
import { HeroSection } from '../sections/HeroSection'
import { PartnershipsSection } from '../sections/PartnershipsSection'
import { ProcessSection } from '../sections/ProcessSection'
import { PromiseSection } from '../sections/PromiseSection'
import { ServiceAreaSection } from '../sections/ServiceAreaSection'
import { ServicesSection } from '../sections/ServicesSection'
import { TrustStrip } from '../sections/TrustStrip'

type HomePageProps = {
  t: SiteContent
  language: Language
  form: FormState
  errors: FormErrors
  status: FormStatus
  serviceOptions: readonly string[]
  cta: ReactNode
  onLanguageChange: (language: Language) => void
  onOpenGallery: () => void
  onFormChange: UpdateForm
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function HomePage({
  t,
  language,
  form,
  errors,
  status,
  serviceOptions,
  cta,
  onLanguageChange,
  onOpenGallery,
  onFormChange,
  onSubmit,
}: HomePageProps) {
  return (
    <main className="min-h-screen bg-background text-on-surface">
      <HomeHeader t={t} language={language} onLanguageChange={onLanguageChange} />
      <HeroSection t={t} cta={cta} />
      <TrustStrip t={t} />
      <ServicesSection t={t} cta={cta} />
      <PromiseSection t={t} cta={cta} />
      <ProcessSection t={t} />
      <GalleryPreviewSection t={t} onOpenGallery={onOpenGallery} />
      <PartnershipsSection t={t} />
      <ServiceAreaSection t={t} />
      <FaqSection t={t} cta={cta} />
      <EstimateSection
        t={t}
        form={form}
        errors={errors}
        status={status}
        serviceOptions={serviceOptions}
        onFormChange={onFormChange}
        onSubmit={onSubmit}
      />
      <Footer t={t} />
    </main>
  )
}
