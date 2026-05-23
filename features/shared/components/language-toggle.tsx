'use client'

import { useLanguage } from '@/features/shared/providers/language-provider'

export function LanguageToggle() {
  const { language, changeLanguage, isLoaded } = useLanguage()

  // Don't render until hydrated to avoid hydration mismatch
  if (!isLoaded) {
    return (
      <button
        disabled
        className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center opacity-50"
        aria-label="Loading language"
      >
        <span className="text-sm font-semibold text-accent">--</span>
      </button>
    )
  }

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
