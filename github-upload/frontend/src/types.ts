export type Language = 'es' | 'en'

export type FormState = {
  name: string
  phone: string
  email: string
  service_type: string
  address_or_area: string
  contact_preference: 'either' | 'phone' | 'email'
  preferred_language: Language
  description: string
}

export type FormStatus = 'idle' | 'sending' | 'success' | 'error' | 'invalid'

export type FormErrors = Partial<Record<keyof FormState, string>>

export type GalleryCategory = 'all' | 'kitchens' | 'bathrooms' | 'flooring' | 'exteriors'

export type GalleryProject = {
  category: Exclude<GalleryCategory, 'all'>
  title: Record<Language, string>
  location: string
  description: Record<Language, string>
  beforeImage: string
  afterImage: string
}

export type UpdateForm = <K extends keyof FormState>(key: K, value: FormState[K]) => void
