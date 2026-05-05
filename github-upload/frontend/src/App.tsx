import type { FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { content } from './content'
import { apiBaseUrl } from './config'
import { CtaRow } from './components/CtaRow'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import type { FormErrors, FormState, FormStatus, GalleryCategory, Language } from './types'

const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  service_type: '',
  address_or_area: '',
  contact_preference: 'either',
  preferred_language: 'es',
  description: '',
}

function isGalleryPath(pathname: string) {
  return pathname.replace(/\/$/, '') === '/gallery'
}

function App() {
  const [language, setLanguage] = useState<Language>('es')
  const [form, setForm] = useState<FormState>({ ...initialForm })
  const [formErrors, setFormErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [currentPage, setCurrentPage] = useState<'home' | 'gallery'>(() =>
    isGalleryPath(window.location.pathname) ? 'gallery' : 'home',
  )
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('all')
  const t = content[language]

  const serviceOptions = useMemo(() => t.services, [t.services])
  const ctaRow = <CtaRow t={t} />

  function updateForm<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setFormErrors((current) => {
      const next = { ...current }
      delete next[key]
      return next
    })
    if (status === 'invalid' || status === 'error') {
      setStatus('idle')
    }
  }

  function updateLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    updateForm('preferred_language', nextLanguage)
  }

  function validateForm(): FormErrors {
    const errors: FormErrors = {}
    const phonePattern = /^[-0-9+().\s]{7,40}$/

    if (form.name.trim().length < 2) {
      errors.name = t.form.nameError
    }

    if (!phonePattern.test(form.phone.trim())) {
      errors.phone = t.form.phoneError
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = t.form.emailError
    }

    if (!form.service_type) {
      errors.service_type = t.form.serviceError
    }

    if (form.description.trim().length < 10) {
      errors.description = t.form.descriptionError
    }

    return errors
  }

  useEffect(() => {
    function syncRoute() {
      setCurrentPage(isGalleryPath(window.location.pathname) ? 'gallery' : 'home')
    }

    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  function openGallery() {
    setGalleryFilter('all')
    window.history.pushState({}, '', '/gallery')
    setCurrentPage('gallery')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goHome(anchor = 'top') {
    const nextUrl = anchor === 'top' ? '/' : `/#${anchor}`
    window.history.pushState({}, '', nextUrl)
    setCurrentPage('home')
    window.setTimeout(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 0)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const errors = validateForm()

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      setStatus('invalid')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(`${apiBaseUrl}/api/estimate-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          email: form.email || null,
          address_or_area: form.address_or_area || null,
        }),
      })

      if (!response.ok) {
        throw new Error('Request failed')
      }

      setForm({ ...initialForm, preferred_language: language })
      setFormErrors({})
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (currentPage === 'gallery') {
    return (
      <GalleryPage
        t={t}
        language={language}
        galleryFilter={galleryFilter}
        onFilterChange={setGalleryFilter}
        onHome={goHome}
        onLanguageChange={updateLanguage}
      />
    )
  }

  return (
    <HomePage
      t={t}
      language={language}
      form={form}
      errors={formErrors}
      status={status}
      serviceOptions={serviceOptions}
      cta={ctaRow}
      onLanguageChange={updateLanguage}
      onOpenGallery={openGallery}
      onFormChange={updateForm}
      onSubmit={handleSubmit}
    />
  )
}

export default App
