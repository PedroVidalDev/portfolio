import { useCallback, useEffect, useRef, useState } from 'react'

import type { FoldDirection } from 'components/ComicPageFlip'
import type { HeaderSectionId } from 'components/HeaderSection'

import { PAGE_ORDER } from '../consts'
import { getInitialSection } from '../helpers'

export const useComicBookNavigation = () => {
  const [currentSection, setCurrentSection] =
    useState<HeaderSectionId>(getInitialSection)
  const [previousSection, setPreviousSection] =
    useState<HeaderSectionId | null>(null)
  const [flipDirection, setFlipDirection] = useState<FoldDirection | null>(null)
  const [flipId, setFlipId] = useState(0)

  const activeBodyRef = useRef<HTMLDivElement | null>(null)

  const handleFlipComplete = useCallback(() => {
    setPreviousSection(null)
    setFlipDirection(null)
  }, [])

  const navigateToSection = useCallback(
    (targetSection: HeaderSectionId, forcedDirection?: FoldDirection) => {
      if (targetSection === currentSection) {
        activeBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const fromIndex = PAGE_ORDER.indexOf(currentSection)
      const toIndex = PAGE_ORDER.indexOf(targetSection)
      const direction: FoldDirection =
        forcedDirection ?? (toIndex > fromIndex ? 'forward' : 'backward')

      setPreviousSection(currentSection)
      setCurrentSection(targetSection)
      setFlipDirection(direction)
      setFlipId((prev) => prev + 1)
      window.history.replaceState(null, '', `#${targetSection}`)

      if (activeBodyRef.current) {
        activeBodyRef.current.scrollTop = 0
      }
    },
    [currentSection],
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (isEditable) {
        return
      }

      const currentIdx = PAGE_ORDER.indexOf(currentSection)

      if (event.key === 'ArrowRight' && currentIdx < PAGE_ORDER.length - 1) {
        navigateToSection(PAGE_ORDER[currentIdx + 1], 'forward')
      } else if (event.key === 'ArrowLeft' && currentIdx > 0) {
        navigateToSection(PAGE_ORDER[currentIdx - 1], 'backward')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSection, navigateToSection])

  const currentIdx = PAGE_ORDER.indexOf(currentSection)
  const nextSection =
    currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : null

  return {
    currentSection,
    previousSection,
    flipDirection,
    flipId,
    nextSection,
    activeBodyRef,
    navigateToSection,
    handleFlipComplete,
  }
}
