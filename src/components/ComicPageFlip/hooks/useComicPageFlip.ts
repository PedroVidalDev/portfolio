import { type RefObject, useId, useLayoutEffect, useRef } from 'react'

import { computePageFoldFrame, easeInOutCubic, easeOutCubic } from '../helpers'
import type {
  AnimateToOptions,
  ComicPageFlipHandle,
  FlipMode,
  FoldControlState,
  FoldDirection,
} from '../types'

interface UseComicPageFlipParams {
  direction: FoldDirection
  mode: FlipMode
  initialFoldProgress?: number
  initialAnchorY?: number
  liveFrameRef?: RefObject<FoldControlState | null>
  handleRef?: RefObject<ComicPageFlipHandle | null>
  durationMs: number
  onComplete: () => void
}

const DEFAULT_ANCHOR_Y = 0.85

export const useComicPageFlip = ({
  direction,
  mode,
  initialFoldProgress,
  initialAnchorY = DEFAULT_ANCHOR_Y,
  liveFrameRef,
  handleRef,
  durationMs,
  onComplete,
}: UseComicPageFlipParams) => {
  const uid = useId().replace(/:/g, '')
  const containerRef = useRef<HTMLDivElement | null>(null)
  const topSlotRef = useRef<HTMLDivElement | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const underPolyRef = useRef<SVGPolygonElement | null>(null)
  const flapPolyRef = useRef<SVGPolygonElement | null>(null)
  const flapHalftoneRef = useRef<SVGPolygonElement | null>(null)
  const creaseLineRef = useRef<SVGLineElement | null>(null)
  const flapGradRef = useRef<SVGLinearGradientElement | null>(null)
  const underGradRef = useRef<SVGLinearGradientElement | null>(null)

  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const initialFrameRef = useRef<FoldControlState>({
    foldProgress:
      initialFoldProgress ?? (direction === 'forward' ? 0.015 : 0.985),
    anchorY: initialAnchorY,
  })

  useLayoutEffect(() => {
    const container = containerRef.current
    const topSlot = topSlotRef.current
    const svg = svgRef.current

    if (!container || !topSlot || !svg) {
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 1
    let height = 1

    const syncDimensions = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
    }

    syncDimensions()

    let currentState: FoldControlState =
      mode === 'interactive' && liveFrameRef?.current
        ? { ...liveFrameRef.current }
        : { ...initialFrameRef.current }

    const applyFoldFrame = (foldProgress: number, anchorY: number) => {
      currentState = { foldProgress, anchorY }
      const frame = computePageFoldFrame(width, height, foldProgress, anchorY)

      topSlot.style.clipPath = frame.keepClipPath

      if (!frame.hasFlap) {
        if (flapPolyRef.current) flapPolyRef.current.setAttribute('points', '')
        if (flapHalftoneRef.current)
          flapHalftoneRef.current.setAttribute('points', '')
        if (underPolyRef.current)
          underPolyRef.current.setAttribute('points', '')
        if (creaseLineRef.current)
          creaseLineRef.current.setAttribute('opacity', '0')
        return
      }

      if (underPolyRef.current) {
        underPolyRef.current.setAttribute('points', frame.shadowStripPoints)
      }
      if (flapPolyRef.current) {
        flapPolyRef.current.setAttribute('points', frame.flapPoints)
      }
      if (flapHalftoneRef.current) {
        flapHalftoneRef.current.setAttribute('points', frame.flapPoints)
      }
      if (creaseLineRef.current) {
        creaseLineRef.current.setAttribute('x1', frame.creaseLine.x1.toFixed(1))
        creaseLineRef.current.setAttribute('y1', frame.creaseLine.y1.toFixed(1))
        creaseLineRef.current.setAttribute('x2', frame.creaseLine.x2.toFixed(1))
        creaseLineRef.current.setAttribute('y2', frame.creaseLine.y2.toFixed(1))
        creaseLineRef.current.setAttribute(
          'opacity',
          frame.creaseOpacity.toFixed(3),
        )
      }
      if (flapGradRef.current) {
        flapGradRef.current.setAttribute('x1', frame.flapGrad.x1.toFixed(1))
        flapGradRef.current.setAttribute('y1', frame.flapGrad.y1.toFixed(1))
        flapGradRef.current.setAttribute('x2', frame.flapGrad.x2.toFixed(1))
        flapGradRef.current.setAttribute('y2', frame.flapGrad.y2.toFixed(1))
      }
      if (underGradRef.current) {
        underGradRef.current.setAttribute('x1', frame.underGrad.x1.toFixed(1))
        underGradRef.current.setAttribute('y1', frame.underGrad.y1.toFixed(1))
        underGradRef.current.setAttribute('x2', frame.underGrad.x2.toFixed(1))
        underGradRef.current.setAttribute('y2', frame.underGrad.y2.toFixed(1))
      }
    }

    let rafId = 0

    const cancelActiveRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const animateTo = (
      targetFoldProgress: number,
      options?: AnimateToOptions,
    ) => {
      cancelActiveRaf()

      const fromProgress = currentState.foldProgress
      const fromAnchorY = currentState.anchorY
      const toAnchorY = options?.targetAnchorY ?? fromAnchorY
      const requestedDuration = options?.durationMs ?? 360
      const totalMs = prefersReducedMotion
        ? Math.min(160, requestedDuration)
        : Math.max(16, requestedDuration)
      const startTime = performance.now()

      const tick = (now: number) => {
        const raw = Math.min(1, (now - startTime) / totalMs)
        const eased = easeOutCubic(raw)
        const nextProgress =
          fromProgress + (targetFoldProgress - fromProgress) * eased
        const nextAnchorY = fromAnchorY + (toAnchorY - fromAnchorY) * eased

        applyFoldFrame(nextProgress, nextAnchorY)

        if (raw < 1) {
          rafId = window.requestAnimationFrame(tick)
        } else {
          rafId = 0
          if (options?.onDone) {
            options.onDone()
          } else {
            onCompleteRef.current()
          }
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    if (handleRef) {
      handleRef.current = {
        setDragFrame: (foldProgress: number, anchorY: number) => {
          cancelActiveRaf()
          applyFoldFrame(foldProgress, anchorY)
        },
        animateTo,
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      syncDimensions()
      applyFoldFrame(currentState.foldProgress, currentState.anchorY)
    })
    resizeObserver.observe(container)

    if (mode === 'interactive') {
      applyFoldFrame(currentState.foldProgress, currentState.anchorY)
    } else {
      const totalMs = prefersReducedMotion ? 180 : durationMs
      const startProgress = direction === 'forward' ? 0.015 : 0.985
      applyFoldFrame(startProgress, DEFAULT_ANCHOR_Y)

      const startTime = performance.now()

      const tick = (now: number) => {
        const raw = Math.min(1, (now - startTime) / totalMs)
        const eased = easeInOutCubic(raw)
        const foldProgress = direction === 'forward' ? eased : 1 - eased
        applyFoldFrame(foldProgress, DEFAULT_ANCHOR_Y)

        if (raw < 1) {
          rafId = window.requestAnimationFrame(tick)
        } else {
          rafId = 0
          onCompleteRef.current()
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      cancelActiveRaf()
      resizeObserver.disconnect()
      if (handleRef) {
        handleRef.current = null
      }
    }
  }, [direction, durationMs, handleRef, liveFrameRef, mode])

  return {
    containerRef,
    topSlotRef,
    svgRef,
    underPolyRef,
    flapPolyRef,
    flapHalftoneRef,
    creaseLineRef,
    flapGradRef,
    underGradRef,
    flapGradId: `flap-grad-${uid}`,
    underGradId: `under-grad-${uid}`,
    halftoneId: `flap-halftone-${uid}`,
    shadowFilterId: `flap-shadow-${uid}`,
  }
}
