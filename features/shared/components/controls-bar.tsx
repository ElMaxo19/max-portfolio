'use client'

import { ThemeToggle } from './theme-toggle'
import { LanguageToggle } from './language-toggle'

export function ControlsBar() {
  return (
    <div className="flex gap-3 items-center">
      <ThemeToggle />
      <LanguageToggle />
    </div>
  )
}
