import { useEffect, useId, useRef } from 'react'

import { computePageFoldFrame, easeInOutCubic } from '../helpers'
import type { FoldDirection } from '../types'

interface UseComicPageFlipParams {
  direction: FoldDirection
  durationMs: number
  onComplete: () => void
}

export const useComicPageFlip = ({
  direction,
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

  useEffect(() => {
    const container = containerRef.current
    const topSlot = topSlotRef.current
    const svg = svgRef.current

    if (!container || !topSlot || !svg) {
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const totalMs = prefersReducedMotion ? 180 : durationMs

    const rect = container.getBoundingClientRect()
    const width = Math.max(1, rect.width)
    const height = Math.max(1, rect.height)
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`)

    const applyProgress = (rawProgress: number) => {
      const eased = easeInOutCubic(rawProgress)
      const foldProgress = direction === 'forward' ? eased : 1 - eased
      const frame = computePageFoldFrame(width, height, foldProgress)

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
        creaseLineRef.current.setAttribute('opacity', '0.85')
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

    applyProgress(0.015)

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const raw = Math.min(1, elapsed / totalMs)
      applyProgress(raw)

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        onCompleteRef.current()
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [direction, durationMs])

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
