import { useState } from 'react'

import { useLanguageContext } from 'contexts/LanguageContext'

import type { HeaderSectionId } from '../types'

interface UseHeaderSectionParams {
  onNavigate: (sectionId: HeaderSectionId) => void
}

export const useHeaderSection = ({ onNavigate }: UseHeaderSectionParams) => {
  const { currentLang, changeLanguage } = useLanguageContext()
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

  const handleToggleMenu = () => {
    setMenuExpanded((prev) => !prev)
  }

  return {
    currentLang,
    menuExpanded,
    handleMenu,
    handleToggleLanguage,
    handleToggleMenu,
  }
}
