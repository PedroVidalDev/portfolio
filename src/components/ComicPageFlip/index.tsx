import { useComicPageFlip } from './hooks/useComicPageFlip'
import {
  BottomPageSlot,
  FlipLayer,
  FoldSvgOverlay,
  TopPageSlot,
} from './styles'
import type { ComicPageFlipProps } from './types'

export type {
  ComicPageFlipHandle,
  ComicPageFlipProps,
  FoldControlState,
  FoldDirection,
} from './types'

export const ComicPageFlip = ({
  direction,
  mode = 'auto',
  initialFoldProgress,
  initialAnchorY,
  liveFrameRef,
  handleRef,
  durationMs = 780,
  topPage,
  bottomPage,
  onComplete,
}: ComicPageFlipProps) => {
  const {
    containerRef,
    topSlotRef,
    svgRef,
    underPolyRef,
    flapPolyRef,
    flapHalftoneRef,
    creaseLineRef,
    flapGradRef,
    underGradRef,
    flapGradId,
    underGradId,
    halftoneId,
    shadowFilterId,
  } = useComicPageFlip({
    direction,
    mode,
    initialFoldProgress,
    initialAnchorY,
    liveFrameRef,
    handleRef,
    durationMs,
    onComplete,
  })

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
              dy='-2'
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
