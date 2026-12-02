import type { FoldDirection } from 'components/ComicPageFlip'
import type { HeaderSectionId } from 'components/HeaderSection'

export interface FlipSession {
  id: number
  fromSection: HeaderSectionId
  toSection: HeaderSectionId
  direction: FoldDirection
  mode: 'auto' | 'interactive'
  initialFoldProgress: number
  initialAnchorY: number
  fromScrollTop: number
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
