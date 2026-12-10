import { createContext, useContext, useState } from 'react'
import { ThemeProvider } from 'styled-components'

import { darkTheme, lightTheme, type ThemeMode } from 'themes'

import type { ThemeContextDataProps, ThemeContextDataProvider } from './types'

const STORAGE_KEY = 'portfolio-theme'

const getInitialThemeMode = (): ThemeMode => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') {
      return saved
    }
  } catch {
    // Ignore storage access errors
  }

  return 'light'
}

export const ThemeContext = createContext({} as ThemeContextDataProvider)

export const ThemeContextProvider = ({ children }: ThemeContextDataProps) => {
  const [themeMode, setThemeModeState] =
    useState<ThemeMode>(getInitialThemeMode)

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode)
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // Ignore storage access errors
    }
  }

  const toggleTheme = () => {
    setThemeMode(themeMode === 'light' ? 'dark' : 'light')
  }

  const activeTheme = themeMode === 'dark' ? darkTheme : lightTheme

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        isDarkMode: themeMode === 'dark',
        toggleTheme,
        setThemeMode,
      }}
    >
      <ThemeProvider theme={activeTheme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  )
}

export const useThemeContext = () => {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      'useThemeContext must be used within a ThemeContextProvider',
    )
  }

  return context
}
