import type { HeaderSectionId } from 'components/HeaderSection'

export const PAGE_ORDER: HeaderSectionId[] = [
  'home',
  'experience',
  'projects',
  'contact',
]

export const PAGE_LABEL_KEYS: Record<HeaderSectionId, string> = {
  home: 'header.option1',
  experience: 'header.option2',
  projects: 'header.option4',
  contact: 'header.option5',
}

export const FLIP_DURATION_MS = 780

export const DRAG_START_THRESHOLD_PX = 10
export const DRAG_HORIZONTAL_RATIO = 1.15
export const DRAG_VERTICAL_ABORT_RATIO = 1.05
export const DRAG_MIN_SPAN_PX = 240
export const DRAG_MAX_SPAN_PX = 720
export const DRAG_WIDTH_RATIO = 0.68
export const DRAG_COMMIT_PROGRESS = 0.28
export const DRAG_MIN_FLICK_PROGRESS = 0.06
export const DRAG_FLICK_VELOCITY_PX_MS = 0.45
export const DRAG_VELOCITY_STALE_MS = 100
export const DRAG_ANCHOR_SMOOTHING = 0.25
export const DRAG_SETTLE_MIN_MS = 160
export const DRAG_SETTLE_MAX_MS = 520
export const DRAG_SETTLE_BASE_MS = 560
export const CORNER_PEEL_INITIAL_PROGRESS = 0.04
