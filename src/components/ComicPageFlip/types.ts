import type { ReactNode } from 'react'

export interface Point2D {
  x: number
  y: number
}

export interface FoldFrameGeometry {
  keepClipPath: string
  flapPoints: string
  shadowStripPoints: string
  creaseLine: { x1: number; y1: number; x2: number; y2: number }
  flapGrad: { x1: number; y1: number; x2: number; y2: number }
  underGrad: { x1: number; y1: number; x2: number; y2: number }
  hasFlap: boolean
}

export type FoldDirection = 'forward' | 'backward'

export interface ComicPageFlipProps {
  direction: FoldDirection
  durationMs?: number
  topPage: ReactNode
  bottomPage: ReactNode
  onComplete: () => void
}
