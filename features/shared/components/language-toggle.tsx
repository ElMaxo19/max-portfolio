'use client'

import { useEffect, useState } from 'react'
import { Globe } from 'lucide-react'

export function LanguageToggle() {
  const [language, setLanguage] = useState<'es' | 'en'>('es')

  useEffect(() => {
    // Check for saved language preference or default to Spanish ('es')
    const savedLanguage = localStorage.getItem('language') as 'es' | 'en' | null
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  const toggleLanguage = () => {
    const newLanguage = language === 'es' ? 'en' : 'es'
    setLanguage(newLanguage)
    localStorage.setItem('language', newLanguage)
    // Dispatch custom event for future i18n integration
    window.dispatchEvent(new Event('languageChange'))
  }

  return (
    <button
      onClick={toggleLanguage}
      className="w-12 h-12 rounded-xl bg-card border border-border flex flex-col items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-lg group select-none hover:cursor-pointer"
      aria-label="Toggle language"
    >
      <Globe className="w-3.5 h-3.5 text-accent/70 group-hover:text-accent group-hover:rotate-12 transition-all duration-300 mb-0.5" />
      <span className="font-bold text-[10px] tracking-wider text-accent">
        {language.toUpperCase()}
      </span>
    </button>
  )
}
