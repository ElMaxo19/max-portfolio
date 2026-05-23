'use client'

import { useLanguage } from '@/hooks/use-language'
import type { Language } from '@/lib/i18n'

export function LanguageToggle() {
  const { language, changeLanguage } = useLanguage()

  const toggleLanguage = () => {
    const newLanguage = language === 'es' ? 'en' : 'es'
    changeLanguage(newLanguage)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors shadow-lg"
      aria-label="Toggle language"
      title={`Cambiar a ${language === 'es' ? 'English' : 'Español'}`}
    >
      <span className="text-sm font-semibold text-accent">
        {language === 'es' ? 'ES' : 'EN'}
      </span>
    </button>
  )
}
