import { useTheme } from 'styled-components'

import { useComicPageFlip } from './hooks/useComicPageFlip'
import { FlipLayer, FoldSvgOverlay } from './styles'
import type { ComicPageFlipProps } from './types'

export type {
  ComicPageFlipHandle,
  ComicPageFlipProps,
  FlipSettleConfig,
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
  settle = null,
  durationMs = 780,
  getTopSlot,
  onComplete,
}: ComicPageFlipProps) => {
  const theme = useTheme()
  const {
    containerRef,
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
    settle,
    durationMs,
    getTopSlot,
    onComplete,
  })

  const foldStops = theme.PAGE_FLIP.FOLD_STOPS

  return (
    <FlipLayer ref={containerRef}>
      <FoldSvgOverlay ref={svgRef} aria-hidden='true'>
        <defs>
          <linearGradient
            id={underGradId}
            ref={underGradRef}
            gradientUnits='userSpaceOnUse'
          >
            <stop offset='0%' stopColor='#05060c' stopOpacity='0.52' />
            <stop offset='32%' stopColor='#05060c' stopOpacity='0.24' />
            <stop offset='72%' stopColor='#05060c' stopOpacity='0.06' />
            <stop offset='100%' stopColor='#05060c' stopOpacity='0' />
          </linearGradient>

          <linearGradient
            id={flapGradId}
            ref={flapGradRef}
            gradientUnits='userSpaceOnUse'
          >
            <stop offset='0%' stopColor={foldStops[0]} />
            <stop offset='7%' stopColor={foldStops[1]} />
            <stop offset='20%' stopColor={foldStops[2]} />
            <stop offset='40%' stopColor={foldStops[3]} />
            <stop offset='78%' stopColor={foldStops[4]} />
            <stop offset='100%' stopColor={foldStops[5]} />
          </linearGradient>

          <pattern
            id={halftoneId}
            width='10'
            height='10'
            patternUnits='userSpaceOnUse'
          >
            <circle
              cx='3'
              cy='3'
              r='1.15'
              fill={theme.COLORS.COMIC_WEB}
              fillOpacity='0.1'
            />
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
              floodColor='#05060c'
              floodOpacity='0.42'
            />
          </filter>
        </defs>

        <polygon ref={underPolyRef} fill={`url(#${underGradId})`} />

        <polygon
          ref={flapPolyRef}
          fill={`url(#${flapGradId})`}
          stroke={theme.COLORS.COMIC_BORDER}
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
          stroke={theme.COLORS.COMIC_BORDER}
          strokeWidth='2.5'
          strokeLinecap='round'
          opacity='0'
        />
      </FoldSvgOverlay>
    </FlipLayer>
  )
}
