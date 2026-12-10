import type { ReactNode } from 'react'
import type { ThemeMode } from 'themes'

export interface ThemeContextDataProps {
  children: ReactNode
}

export interface ThemeContextDataProvider {
  themeMode: ThemeMode
  isDarkMode: boolean
  isTransitioning: boolean
  toggleTheme: () => void
  setThemeMode: (mode: ThemeMode) => void
}
