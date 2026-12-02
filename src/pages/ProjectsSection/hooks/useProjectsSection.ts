import { useState } from 'react'

import { useLanguageContext } from 'contexts/LanguageContext'

import { PROJECT_BURSTS, PROJECTS_ITEMS } from '../consts'

export const useProjectsSection = () => {
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'

  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)

  const handleProjectShift = (direction: number) => {
    setCurrentProjectIndex(
      (prev) =>
        (prev + direction + PROJECTS_ITEMS.length) % PROJECTS_ITEMS.length,
    )
  }

  const displayedProject = PROJECTS_ITEMS[currentProjectIndex]
  const currentBurst =
    PROJECT_BURSTS[currentProjectIndex % PROJECT_BURSTS.length]

  return {
    lang,
    currentProjectIndex,
    displayedProject,
    currentBurst,
    setCurrentProjectIndex,
    handleProjectShift,
  }
}
