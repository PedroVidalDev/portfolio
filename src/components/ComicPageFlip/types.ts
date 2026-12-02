import type { RefObject } from 'react'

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
  creaseOpacity: number
  hasFlap: boolean
}

export type FoldDirection = 'forward' | 'backward'

export type FlipMode = 'auto' | 'interactive'

export interface FoldControlState {
  foldProgress: number
  anchorY: number
}

export interface FlipSettleConfig {
  targetFoldProgress: number
  durationMs: number
  targetAnchorY?: number
}

export interface ComicPageFlipHandle {
  setDragFrame: (foldProgress: number, anchorY: number) => void
}

export interface ComicPageFlipProps {
  direction: FoldDirection
  mode?: FlipMode
  initialFoldProgress?: number
  initialAnchorY?: number
  liveFrameRef?: RefObject<FoldControlState | null>
  handleRef?: RefObject<ComicPageFlipHandle | null>
  settle?: FlipSettleConfig | null
  durationMs?: number
  getTopSlot: () => HTMLDivElement | null
  onComplete: () => void
}
