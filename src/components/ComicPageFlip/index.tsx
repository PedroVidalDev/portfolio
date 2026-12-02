import { useEffect, useId, useRef, type ReactNode } from 'react'
import styled from 'styled-components'

import { computePageFoldFrame } from './geometry'

export type FoldDirection = 'forward' | 'backward'

interface ComicPageFlipProps {
  direction: FoldDirection
  durationMs?: number
  topPage: ReactNode
  bottomPage: ReactNode
  onComplete: () => void
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const FlipLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  overflow: hidden;
  pointer-events: none;
`

const BottomPageSlot = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
`

const TopPageSlot = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  will-change: clip-path;
`

const FoldSvgOverlay = styled.svg`
  position: absolute;
  inset: 0;
  z-index: 6;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
`

export const ComicPageFlip = ({
  direction,
  durationMs = 780,
  topPage,
  bottomPage,
  onComplete,
}: ComicPageFlipProps) => {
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

    // Apply initial frame synchronously so there is zero flash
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

  const flapGradId = `flap-grad-${uid}`
  const underGradId = `under-grad-${uid}`
  const halftoneId = `flap-halftone-${uid}`
  const shadowFilterId = `flap-shadow-${uid}`

  return (
    <FlipLayer ref={containerRef}>
      <BottomPageSlot>{bottomPage}</BottomPageSlot>
      <TopPageSlot ref={topSlotRef}>{topPage}</TopPageSlot>

      <FoldSvgOverlay ref={svgRef} aria-hidden='true'>
        <defs>
          <linearGradient
            id={underGradId}
            ref={underGradRef}
            gradientUnits='userSpaceOnUse'
          >
            <stop offset='0%' stopColor='#111111' stopOpacity='0.48' />
            <stop offset='32%' stopColor='#111111' stopOpacity='0.2' />
            <stop offset='72%' stopColor='#111111' stopOpacity='0.05' />
            <stop offset='100%' stopColor='#111111' stopOpacity='0' />
          </linearGradient>

          <linearGradient
            id={flapGradId}
            ref={flapGradRef}
            gradientUnits='userSpaceOnUse'
          >
            <stop offset='0%' stopColor='#a99878' />
            <stop offset='7%' stopColor='#dfd0b0' />
            <stop offset='20%' stopColor='#fffef9' />
            <stop offset='40%' stopColor='#fbf0d7' />
            <stop offset='78%' stopColor='#efe0be' />
            <stop offset='100%' stopColor='#d9c69e' />
          </linearGradient>

          <pattern
            id={halftoneId}
            width='10'
            height='10'
            patternUnits='userSpaceOnUse'
          >
            <circle cx='3' cy='3' r='1.15' fill='#111111' fillOpacity='0.09' />
          </pattern>

          <filter
            id={shadowFilterId}
            x='-25%'
            y='-25%'
            width='160%'
            height='160%'
          >
            <feDropShadow
              dx='-8'
              dy='-5'
              stdDeviation='11'
              floodColor='#111111'
              floodOpacity='0.34'
            />
          </filter>
        </defs>

        <polygon ref={underPolyRef} fill={`url(#${underGradId})`} />

        <polygon
          ref={flapPolyRef}
          fill={`url(#${flapGradId})`}
          stroke='#111111'
          strokeWidth='3.5'
          strokeLinejoin='round'
          filter={`url(#${shadowFilterId})`}
        />

        <polygon
          ref={flapHalftoneRef}
          fill={`url(#${halftoneId})`}
          pointerEvents='none'
        />

        <line
          ref={creaseLineRef}
          stroke='#111111'
          strokeWidth='2.5'
          strokeLinecap='round'
          opacity='0'
        />
      </FoldSvgOverlay>
    </FlipLayer>
  )
}
