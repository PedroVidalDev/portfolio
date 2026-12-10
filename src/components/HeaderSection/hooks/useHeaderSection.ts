import { useState } from 'react'

import { useLanguageContext } from 'contexts/LanguageContext'
import { useThemeContext } from 'contexts/ThemeContext'

import type { HeaderSectionId } from '../types'

interface UseHeaderSectionParams {
  onNavigate: (sectionId: HeaderSectionId) => void
}

export const useHeaderSection = ({ onNavigate }: UseHeaderSectionParams) => {
  const { currentLang, changeLanguage } = useLanguageContext()
  const { isDarkMode, toggleTheme } = useThemeContext()
  const [menuExpanded, setMenuExpanded] = useState(false)

  const handleMenu = (sectionId?: HeaderSectionId) => {
    if (sectionId) {
      onNavigate(sectionId)
    }

    if (menuExpanded) {
      setMenuExpanded(false)
    }
  }

  const handleToggleLanguage = () => {
    changeLanguage(currentLang === 'en' ? 'pt' : 'en')
    handleMenu()
  }

  const handleToggleTheme = () => {
    toggleTheme()
    handleMenu()
  }

  const handleToggleMenu = () => {
    setMenuExpanded((prev) => !prev)
  }

  return {
    currentLang,
    isDarkMode,
    menuExpanded,
    handleMenu,
    handleToggleLanguage,
    handleToggleTheme,
    handleToggleMenu,
  }
}
