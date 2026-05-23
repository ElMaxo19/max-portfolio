'use client'

import { useEffect, useState, useCallback } from 'react'
import type { Language } from '@/lib/i18n'

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('es')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language') as Language | null
    const lang = savedLanguage || 'es'
    setLanguage(lang)
    document.documentElement.lang = lang
    setIsLoaded(true)
  }, [])

  const changeLanguage = useCallback((newLanguage: Language) => {
    setLanguage(newLanguage)
    document.documentElement.lang = newLanguage
    localStorage.setItem('language', newLanguage)
    window.dispatchEvent(new CustomEvent('languageChange', { detail: { language: newLanguage } }))
  }, [])

  return { language, changeLanguage, isLoaded }
}
