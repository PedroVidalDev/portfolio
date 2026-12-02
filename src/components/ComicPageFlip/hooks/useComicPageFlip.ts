import {
  type RefObject,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
} from 'react'

import { computePageFoldFrame, easeInOutCubic, easeOutCubic } from '../helpers'
import type {
  ComicPageFlipHandle,
  FlipMode,
  FlipSettleConfig,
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
  settle?: FlipSettleConfig | null
  durationMs: number
  getTopSlot: () => HTMLDivElement | null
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
  settle = null,
  durationMs,
  getTopSlot,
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
  const getTopSlotRef = useRef(getTopSlot)
  getTopSlotRef.current = getTopSlot

  const dimensionsRef = useRef({ width: 1, height: 1 })
  const currentStateRef = useRef<FoldControlState>({
    foldProgress:
      initialFoldProgress ?? (direction === 'forward' ? 0.015 : 0.985),
    anchorY: initialAnchorY,
  })

  const applyFoldFrame = useCallback(
    (foldProgress: number, anchorY: number) => {
      const topSlot = topSlotRef.current
      if (!topSlot) {
        return
      }

      currentStateRef.current = { foldProgress, anchorY }
      const { width, height } = dimensionsRef.current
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
    },
    [],
  )

  useLayoutEffect(() => {
    const container = containerRef.current
    const topSlot = getTopSlotRef.current()
    const svg = svgRef.current

    if (!container || !topSlot || !svg) {
      return
    }

    topSlotRef.current = topSlot

    const syncDimensions = () => {
      const rect = container.getBoundingClientRect()
      const width = Math.max(1, rect.width)
      const height = Math.max(1, rect.height)
      dimensionsRef.current = { width, height }
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
    }

    syncDimensions()

    if (mode === 'interactive' && liveFrameRef?.current) {
      currentStateRef.current = { ...liveFrameRef.current }
    }

    if (handleRef) {
      handleRef.current = {
        setDragFrame: applyFoldFrame,
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      syncDimensions()
      applyFoldFrame(
        currentStateRef.current.foldProgress,
        currentStateRef.current.anchorY,
      )
    })
    resizeObserver.observe(container)

    if (mode === 'interactive') {
      applyFoldFrame(
        currentStateRef.current.foldProgress,
        currentStateRef.current.anchorY,
      )

      return () => {
        resizeObserver.disconnect()
        topSlot.style.clipPath = ''
        topSlotRef.current = null
        if (handleRef) {
          handleRef.current = null
        }
      }
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const totalMs = prefersReducedMotion ? 180 : durationMs
    const startProgress = direction === 'forward' ? 0.015 : 0.985
    applyFoldFrame(startProgress, DEFAULT_ANCHOR_Y)

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const raw = Math.max(0, Math.min(1, (now - startTime) / totalMs))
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

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      resizeObserver.disconnect()
      topSlot.style.clipPath = ''
      topSlotRef.current = null
      if (handleRef) {
        handleRef.current = null
      }
    }
  }, [applyFoldFrame, direction, durationMs, handleRef, liveFrameRef, mode])

  useLayoutEffect(() => {
    if (mode !== 'interactive' || !settle) {
      return
    }

    const initialState = liveFrameRef?.current ?? currentStateRef.current
    const fromProgress = initialState.foldProgress
    const fromAnchorY = initialState.anchorY
    const toAnchorY = settle.targetAnchorY ?? fromAnchorY
    const targetFoldProgress = settle.targetFoldProgress

    if (Math.abs(targetFoldProgress - fromProgress) < 0.001) {
      applyFoldFrame(targetFoldProgress, toAnchorY)
      onCompleteRef.current()
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const totalMs = prefersReducedMotion
      ? Math.min(160, settle.durationMs)
      : Math.max(16, settle.durationMs)

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const raw = Math.max(0, Math.min(1, (now - startTime) / totalMs))
      const eased = easeOutCubic(raw)
      const nextProgress =
        fromProgress + (targetFoldProgress - fromProgress) * eased
      const nextAnchorY = fromAnchorY + (toAnchorY - fromAnchorY) * eased

      applyFoldFrame(nextProgress, nextAnchorY)

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = 0
        onCompleteRef.current()
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [applyFoldFrame, liveFrameRef, mode, settle])

  return {
    containerRef,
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
