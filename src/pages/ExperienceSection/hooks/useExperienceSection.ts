import { useRef, useState } from 'react'

import { useLanguageContext } from 'contexts/LanguageContext'

import {
  EXPERIENCE_BURST_WORDS,
  EXPERIENCE_PANEL_SCROLL_OFFSET_PX,
  EXPERIENCE_SECTIONS,
  type ExperienceSectionValue,
} from '../consts'
import { scrollElementWithinContainer } from '../helpers'

export const useExperienceSection = () => {
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'

  const [selectedExperienceItem, setSelectedExperienceItem] =
    useState<ExperienceSectionValue>('experience')
  const [burstWordIndex, setBurstWordIndex] = useState(0)
  const contentPanelRef = useRef<HTMLDivElement | null>(null)

  const handleSelectSection = (value: ExperienceSectionValue) => {
    setSelectedExperienceItem(value)

    if (window.matchMedia('(max-width: 1024px)').matches) {
      window.requestAnimationFrame(() => {
        if (contentPanelRef.current) {
          scrollElementWithinContainer(
            contentPanelRef.current,
            EXPERIENCE_PANEL_SCROLL_OFFSET_PX,
          )
        }
      })
    }
  }

  const handleCycleBurstWord = () => {
    setBurstWordIndex((prev) => prev + 1)
  }

  const currentSection =
    EXPERIENCE_SECTIONS.find(
      (section) => section.value === selectedExperienceItem,
    ) ?? EXPERIENCE_SECTIONS[0]

  const currentBurstWord =
    EXPERIENCE_BURST_WORDS[burstWordIndex % EXPERIENCE_BURST_WORDS.length]

  return {
    lang,
    selectedExperienceItem,
    currentSection,
    currentBurstWord,
    contentPanelRef,
    handleSelectSection,
    handleCycleBurstWord,
  }
}
