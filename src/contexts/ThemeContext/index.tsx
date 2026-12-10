import { createContext, useCallback, useContext, useState } from 'react'
import { ThemeProvider } from 'styled-components'

import { SymbioteTransition } from 'components/SymbioteTransition'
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

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const ThemeContext = createContext({} as ThemeContextDataProvider)

export const ThemeContextProvider = ({ children }: ThemeContextDataProps) => {
  const [themeMode, setThemeModeState] =
    useState<ThemeMode>(getInitialThemeMode)
  const [transitionTarget, setTransitionTarget] = useState<ThemeMode | null>(
    null,
  )

  const applyThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode)
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const toggleTheme = useCallback(() => {
    if (transitionTarget !== null) {
      return
    }

    const nextMode: ThemeMode = themeMode === 'light' ? 'dark' : 'light'

    if (prefersReducedMotion()) {
      applyThemeMode(nextMode)
      return
    }

    setTransitionTarget(nextMode)
  }, [applyThemeMode, themeMode, transitionTarget])

  const handleMidpoint = useCallback(() => {
    if (transitionTarget) {
      applyThemeMode(transitionTarget)
    }
  }, [applyThemeMode, transitionTarget])

  const handleComplete = useCallback(() => {
    setTransitionTarget(null)
  }, [])

  const activeTheme = themeMode === 'dark' ? darkTheme : lightTheme

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        isDarkMode: themeMode === 'dark',
        isTransitioning: transitionTarget !== null,
        toggleTheme,
        setThemeMode: applyThemeMode,
      }}
    >
      <ThemeProvider theme={activeTheme}>
        {children}
        <SymbioteTransition
          active={transitionTarget !== null}
          direction={transitionTarget === 'dark' ? 'to-dark' : 'to-light'}
          onMidpoint={handleMidpoint}
          onComplete={handleComplete}
        />
      </ThemeProvider>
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
