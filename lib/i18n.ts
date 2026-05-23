import { z } from 'zod'

export type Language = 'es' | 'en'

const translations = {
  es: {
    nav: {
      about: 'Acerca de',
      resume: 'Currículum',
      portfolio: 'Portafolio',
      contact: 'Contacto',
    },
    sidebar: {
      email: 'Email',
      phone: 'Teléfono',
      birthday: 'Cumpleaños',
      location: 'Ubicación',
    },
  },
  en: {
    nav: {
      about: 'About',
      resume: 'Resume',
      portfolio: 'Portfolio',
      contact: 'Contact',
    },
    sidebar: {
      email: 'Email',
      phone: 'Phone',
      birthday: 'Birthday',
      location: 'Location',
    },
  },
}

export function t(key: string, language: Language): string {
  const keys = key.split('.')
  let value: any = translations[language]
  
  for (const k of keys) {
    value = value?.[k]
  }
  
  return value || key
}

export { translations }
