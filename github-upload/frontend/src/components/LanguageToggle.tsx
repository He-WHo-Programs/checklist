import type { Language } from '../types'

type LanguageToggleProps = {
  language: Language
  onChange: (language: Language) => void
}

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <div className="flex rounded-md border border-outline-variant bg-surface-container-lowest p-1 text-sm shadow-sm">
      <button
        className={`rounded px-3 py-1 text-xs font-bold transition ${language === 'es' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'}`}
        onClick={() => onChange('es')}
        type="button"
      >
        ES
      </button>
      <button
        className={`rounded px-3 py-1 text-xs font-bold transition ${language === 'en' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'}`}
        onClick={() => onChange('en')}
        type="button"
      >
        EN
      </button>
    </div>
  )
}
