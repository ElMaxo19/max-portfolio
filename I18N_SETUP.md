# Sistema de Internacionalización (i18n)

## 📋 Estructura Implementada

He creado un sistema completo de internacionalización reutilizando el patrón del `ThemeToggle`. Aquí está cómo funciona:

### 1. **Archivos Creados**

#### `features/shared/components/language-toggle.tsx`
- Botón idéntico en estilos al `ThemeToggle`
- Muestra "ES" o "EN" según el idioma actual
- Usa el hook `useLanguage()` para manejar cambios
- Tiene tooltip con el idioma al que cambiaría

#### `features/shared/components/controls-bar.tsx`
- Contenedor que agrupa `ThemeToggle` + `LanguageToggle`
- Usa `flex gap-3` para espaciar los botones
- Se renderiza en la esquina superior derecha

#### `lib/i18n.ts`
- Objeto con las traducciones (español e inglés)
- Función `t(key, language)` para acceder a las traducciones
- Fácil de expandir: solo agrega más idiomas en el objeto `translations`

#### `hooks/use-language.ts`
- Hook personalizado `useLanguage()`
- Maneja localStorage para persistencia
- Dispara eventos `languageChange` cuando cambia el idioma
- Setea `lang` en el `<html>` tag para accesibilidad

### 2. **Cómo Usar**

#### En Componentes Client-Side:
```tsx
'use client'

import { useLanguage } from '@/hooks/use-language'
import { t } from '@/lib/i18n'

export function MyComponent() {
  const { language, changeLanguage } = useLanguage()
  
  return (
    <div>
      <p>{t('nav.about', language)}</p>
      <button onClick={() => changeLanguage('en')}>
        Change to English
      </button>
    </div>
  )
}
```

#### Agregar Nuevas Traducciones:
En `lib/i18n.ts`, expande el objeto `translations`:

```ts
const translations = {
  es: {
    nav: { /* ... */ },
    sidebar: { /* ... */ },
    newSection: {
      key1: 'Valor en español',
      key2: 'Otro valor',
    },
  },
  en: {
    // ... igual estructura
  },
}
```

### 3. **Flujo de Cambio de Idioma**

1. Usuario hace click en el botón "ES"/"EN"
2. `toggleLanguage()` llama a `changeLanguage(newLanguage)`
3. El hook actualiza localStorage y el atributo `lang` del HTML
4. Se dispara evento `languageChange` (para otros componentes que lo escuchen)
5. Los componentes que usan `useLanguage()` se re-renderizan con el nuevo idioma

### 4. **Reutilización de Estilos**

El `LanguageToggle` reutiliza **exactamente** los mismos estilos que `ThemeToggle`:

```tsx
className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors shadow-lg"
```

Solo cambia el contenido (texto "ES"/"EN" en lugar de ícono Sun/Moon).

---

## 📁 Archivos Modificados/Creados

✅ **Creados:**
- `features/shared/components/language-toggle.tsx`
- `features/shared/components/controls-bar.tsx`
- `lib/i18n.ts`
- `hooks/use-language.ts`

✅ **Modificados:**
- `features/shared/components/index.ts` - Exporta nuevos componentes
- `app/page.tsx` - Usa `ControlsBar` y traducciones en navegación

---

## 🎨 Ventajas del Enfoque

1. **Reutilización**: Mismos estilos que el botón de tema
2. **Escalable**: Agregar idiomas es trivial (solo llenar el objeto)
3. **Persistente**: Guarda preferencia en localStorage
4. **Accesible**: Setea `lang` en HTML y tiene aria-label
5. **Reactivo**: Los componentes se re-renderizan automáticamente
6. **Patrón consistente**: Igual que cómo funciona el tema oscuro/claro

---

## 🚀 Próximos Pasos (Opcional)

- Traducir más contenido (ProfileSidebar, secciones, etc.)
- Agregar más idiomas (francés, alemán, etc.)
- Usar una librería como `next-intl` si necesitas features avanzadas (SEO, URL prefixes, etc.)
- Crear un contexto global si tienes muchos componentes que necesitan el idioma
