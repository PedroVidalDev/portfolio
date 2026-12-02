import { useCallback, useEffect, useRef, useState } from 'react'

import type {
  ComicPageFlipHandle,
  FoldDirection,
} from 'components/ComicPageFlip'
import type { HeaderSectionId } from 'components/HeaderSection'

import { PAGE_ORDER } from '../consts'
import { getInitialSection } from '../helpers'
import type {
  FlipBurstState,
  FlipSession,
  StartInteractiveDragParams,
} from '../types'

const DEFAULT_AUTO_ANCHOR_Y = 0.85

export const useComicBookNavigation = () => {
  const [currentSection, setCurrentSection] =
    useState<HeaderSectionId>(getInitialSection)
  const [flipSession, setFlipSession] = useState<FlipSession | null>(null)
  const [burstState, setBurstState] = useState<FlipBurstState | null>(null)

  const flipIdRef = useRef(0)
  const activeBodyRef = useRef<HTMLDivElement | null>(null)
  const pendingRestoreScrollRef = useRef<number | null>(null)
  const flipHandleRef = useRef<ComicPageFlipHandle | null>(null)

  const clearBurst = useCallback((burstId: number) => {
    setBurstState((current) =>
      current && current.id === burstId ? null : current,
    )
  }, [])

  const handleFlipComplete = useCallback((sessionId?: number) => {
    setFlipSession((current) => {
      if (!current) {
        return null
      }
      if (sessionId !== undefined && current.id !== sessionId) {
        return current
      }
      return null
    })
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

      const nextId = flipIdRef.current + 1
      flipIdRef.current = nextId
      const fromScrollTop = activeBodyRef.current?.scrollTop ?? 0
      pendingRestoreScrollRef.current = null

      setCurrentSection(targetSection)
      setBurstState({ id: nextId, direction })
      setFlipSession({
        id: nextId,
        fromSection: currentSection,
        toSection: targetSection,
        direction,
        mode: 'auto',
        initialFoldProgress: direction === 'forward' ? 0.015 : 0.985,
        initialAnchorY: DEFAULT_AUTO_ANCHOR_Y,
        fromScrollTop,
      })
      window.history.replaceState(null, '', `#${targetSection}`)
    },
    [currentSection],
  )

  const startInteractiveDrag = useCallback(
    ({
      direction,
      targetSection,
      initialFoldProgress,
      initialAnchorY,
    }: StartInteractiveDragParams): number => {
      const nextId = flipIdRef.current + 1
      flipIdRef.current = nextId
      const fromScrollTop = activeBodyRef.current?.scrollTop ?? 0
      pendingRestoreScrollRef.current = null

      setFlipSession({
        id: nextId,
        fromSection: currentSection,
        toSection: targetSection,
        direction,
        mode: 'interactive',
        initialFoldProgress,
        initialAnchorY,
        fromScrollTop,
      })

      return nextId
    },
    [currentSection],
  )

  const commitInteractiveDrag = useCallback(
    (
      sessionId: number,
      targetSection: HeaderSectionId,
      direction: FoldDirection,
    ) => {
      pendingRestoreScrollRef.current = null
      setCurrentSection(targetSection)
      setBurstState({ id: sessionId, direction })
      window.history.replaceState(null, '', `#${targetSection}`)
    },
    [],
  )

  const cancelInteractiveDrag = useCallback((sessionId: number) => {
    setFlipSession((current) => {
      if (!current || current.id !== sessionId) {
        return current
      }
      pendingRestoreScrollRef.current = current.fromScrollTop
      return null
    })
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (isEditable || flipSession?.mode === 'interactive') {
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
  }, [currentSection, flipSession?.mode, navigateToSection])

  const currentIdx = PAGE_ORDER.indexOf(currentSection)
  const prevSection = currentIdx > 0 ? PAGE_ORDER[currentIdx - 1] : null
  const nextSection =
    currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : null

  return {
    currentSection,
    prevSection,
    nextSection,
    flipSession,
    burstState,
    isFlipping: flipSession !== null,
    activeBodyRef,
    pendingRestoreScrollRef,
    flipHandleRef,
    navigateToSection,
    startInteractiveDrag,
    commitInteractiveDrag,
    cancelInteractiveDrag,
    handleFlipComplete,
    clearBurst,
  }
}
