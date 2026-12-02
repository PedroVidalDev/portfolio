import type { FlipSettleConfig, FoldDirection } from 'components/ComicPageFlip'
import type { HeaderSectionId } from 'components/HeaderSection'

export type PageSlotRole = 'active' | 'top' | 'bottom' | 'hidden'

export interface FlipSession {
  id: number
  fromSection: HeaderSectionId
  toSection: HeaderSectionId
  direction: FoldDirection
  mode: 'auto' | 'interactive'
  initialFoldProgress: number
  initialAnchorY: number
  settle: FlipSettleConfig | null
}

export interface FlipBurstState {
  id: number
  direction: FoldDirection
}

export interface StartInteractiveDragParams {
  direction: FoldDirection
  targetSection: HeaderSectionId
  initialFoldProgress: number
  initialAnchorY: number
}

export interface SettleInteractiveDragParams {
  sessionId: number
  targetSection: HeaderSectionId
  direction: FoldDirection
  targetFoldProgress: number
  durationMs: number
  committed: boolean
}
