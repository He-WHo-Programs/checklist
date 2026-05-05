import type { FormEvent } from 'react'
import { Mail, PaintRoller, Phone } from 'lucide-react'
import { publicEmail, publicPhone, serviceArea } from '../config'
import type { SiteContent } from '../content'
import type { FormErrors, FormState, FormStatus, Language, UpdateForm } from '../types'

type EstimateSectionProps = {
  t: SiteContent
  form: FormState
  errors: FormErrors
  status: FormStatus
  serviceOptions: readonly string[]
  onFormChange: UpdateForm
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function EstimateSection({ t, form, errors, status, serviceOptions, onFormChange, onSubmit }: EstimateSectionProps) {
  const fieldClass = (hasError: boolean) =>
    `min-h-12 rounded-md border bg-surface-container-lowest px-3 py-3 font-normal text-on-surface outline-none transition placeholder:text-on-surface-variant/60 focus:ring-2 ${
      hasError
        ? 'border-error focus:border-error focus:ring-error/20'
        : 'border-outline-variant focus:border-primary focus:ring-primary/20'
    }`

  const errorMessage = (field: keyof FormErrors) =>
    errors[field] ? (
      <p id={`${field}-error`} className="text-sm font-semibold text-error">
        {errors[field]}
      </p>
    ) : null

  return (
    <section id="estimate" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{t.formTitle}</h2>
        <p className="mt-3 text-pretty leading-7 text-on-surface-variant">{t.formIntro}</p>
        <div id="contact" className="mt-8 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 shadow-soft">
          <h3 className="text-xl font-extrabold leading-snug">{t.contactTitle}</h3>
          <p className="mt-2 text-sm leading-6 text-on-surface-variant">{serviceArea}</p>
          <div className="mt-5 flex flex-col gap-3">
            <a className="inline-flex items-center gap-2 font-bold text-primary transition hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={`tel:${publicPhone}`}>
              <Phone size={18} />
              {t.call}: {publicPhone}
            </a>
            <a className="inline-flex items-center gap-2 font-bold text-primary transition hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href={`mailto:${publicEmail}`}>
              <Mail size={18} />
              {t.email}: {publicEmail}
            </a>
          </div>
        </div>
      </div>

      <form className="grid gap-5 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 shadow-panel sm:p-6" onSubmit={onSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-3 text-sm font-bold text-on-surface">
            {t.form.name} *
            <input
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={errors.name ? 'true' : undefined}
              autoComplete="name"
              className={fieldClass(Boolean(errors.name))}
              minLength={2}
              name="name"
              required
              value={form.name}
              onChange={(event) => onFormChange('name', event.target.value)}
            />
            {errorMessage('name')}
          </label>
          <label className="grid gap-3 text-sm font-bold text-on-surface">
            {t.form.phone} *
            <input
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              aria-invalid={errors.phone ? 'true' : undefined}
              autoComplete="tel"
              className={fieldClass(Boolean(errors.phone))}
              inputMode="tel"
              name="phone"
              pattern="[-0-9+().\s]{7,40}"
              required
              type="tel"
              value={form.phone}
              onChange={(event) => onFormChange('phone', event.target.value)}
            />
            {errorMessage('phone')}
          </label>
        </div>
        <label className="grid gap-3 text-sm font-bold text-on-surface">
          {t.form.email}
          <input
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={errors.email ? 'true' : undefined}
            autoComplete="email"
            className={fieldClass(Boolean(errors.email))}
            name="email"
            type="email"
            value={form.email}
            onChange={(event) => onFormChange('email', event.target.value)}
          />
          {errorMessage('email')}
        </label>
        <label className="grid gap-3 text-sm font-bold text-on-surface">
          {t.form.serviceType} *
          <select
            aria-describedby={errors.service_type ? 'service_type-error' : undefined}
            aria-invalid={errors.service_type ? 'true' : undefined}
            className={fieldClass(Boolean(errors.service_type))}
            name="service_type"
            required
            value={form.service_type}
            onChange={(event) => onFormChange('service_type', event.target.value)}
          >
            <option value=""></option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errorMessage('service_type')}
        </label>
        <label className="grid gap-3 text-sm font-bold text-on-surface">
          {t.form.addressOrArea}
          <input
            autoComplete="street-address"
            className={fieldClass(false)}
            name="address_or_area"
            value={form.address_or_area}
            onChange={(event) => onFormChange('address_or_area', event.target.value)}
          />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-3 text-sm font-bold text-on-surface">
            {t.form.contactPreference}
            <select
              className={fieldClass(false)}
              name="contact_preference"
              value={form.contact_preference}
              onChange={(event) => onFormChange('contact_preference', event.target.value as FormState['contact_preference'])}
            >
              <option value="either">{t.preferences.either}</option>
              <option value="phone">{t.preferences.phone}</option>
              <option value="email">{t.preferences.email}</option>
            </select>
          </label>
          <label className="grid gap-3 text-sm font-bold text-on-surface">
            {t.form.language}
            <select
              className={fieldClass(false)}
              name="preferred_language"
              value={form.preferred_language}
              onChange={(event) => onFormChange('preferred_language', event.target.value as Language)}
            >
              <option value="es">Espanol</option>
              <option value="en">English</option>
            </select>
          </label>
        </div>
        <label className="grid gap-3 text-sm font-bold text-on-surface">
          {t.form.description} *
          <textarea
            aria-describedby={errors.description ? 'description-error' : undefined}
            aria-invalid={errors.description ? 'true' : undefined}
            className={`${fieldClass(Boolean(errors.description))} min-h-36 resize-y`}
            minLength={10}
            name="description"
            required
            value={form.description}
            onChange={(event) => onFormChange('description', event.target.value)}
          />
          {errorMessage('description')}
        </label>

        <div aria-live="polite" role="status">
          {status === 'invalid' && <p className="text-sm font-semibold text-error">{t.form.submitError}</p>}
          {status === 'success' && <p className="text-sm font-semibold text-secondary">{t.form.success}</p>}
          {status === 'error' && <p className="text-sm font-semibold text-error">{t.form.error}</p>}
        </div>

        <button
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-bold text-on-secondary shadow-soft transition hover:-translate-y-0.5 hover:bg-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-70"
          disabled={status === 'sending'}
          type="submit"
        >
          <PaintRoller size={18} />
          {status === 'sending' ? t.form.sending : t.form.submit}
        </button>
      </form>
    </section>
  )
}
