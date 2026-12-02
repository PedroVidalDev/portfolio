import type { HeaderSectionId } from 'components/HeaderSection'

import {
  DRAG_COMMIT_PROGRESS,
  DRAG_FLICK_VELOCITY_PX_MS,
  DRAG_MAX_SPAN_PX,
  DRAG_MIN_FLICK_PROGRESS,
  DRAG_MIN_SPAN_PX,
  DRAG_SETTLE_BASE_MS,
  DRAG_SETTLE_MAX_MS,
  DRAG_SETTLE_MIN_MS,
  DRAG_WIDTH_RATIO,
  PAGE_ORDER,
} from './consts'
import type { PageSlotRole } from './types'

const DRAG_BLOCKER_SELECTOR =
  'input, textarea, select, option, button, a, label, [role="button"], [contenteditable="true"]'

export const getInitialSection = (): HeaderSectionId => {
  const hash = window.location.hash.replace('#', '') as HeaderSectionId
  return PAGE_ORDER.includes(hash) ? hash : 'home'
}

export const getPageSlotRole = (
  sectionId: HeaderSectionId,
  currentSection: HeaderSectionId,
  topSection: HeaderSectionId | null,
  bottomSection: HeaderSectionId | null,
): PageSlotRole => {
  if (topSection && bottomSection) {
    if (sectionId === topSection) {
      return 'top'
    }
    if (sectionId === bottomSection) {
      return 'bottom'
    }
    return 'hidden'
  }

  return sectionId === currentSection ? 'active' : 'hidden'
}

export const isCornerPeelHandle = (target: EventTarget | null): boolean => {
  if (!(target instanceof Element)) {
    return false
  }
  return Boolean(target.closest('[data-book-drag-handle="corner"]'))
}

export const isInteractiveDragBlocker = (
  target: EventTarget | null,
): boolean => {
  if (!(target instanceof Element)) {
    return false
  }
  if (target.closest('[data-book-drag-handle]')) {
    return false
  }
  return Boolean(target.closest(DRAG_BLOCKER_SELECTOR))
}

export const computeDragSpan = (stageWidth: number): number =>
  Math.min(
    DRAG_MAX_SPAN_PX,
    Math.max(DRAG_MIN_SPAN_PX, stageWidth * DRAG_WIDTH_RATIO),
  )

export const computeNormalizedAnchorY = (
  clientY: number,
  stageRect: DOMRect,
): number => {
  if (stageRect.height <= 0) {
    return 0.5
  }
  const normalized = (clientY - stageRect.top) / stageRect.height
  return Math.max(0.08, Math.min(0.92, normalized))
}

export const shouldCommitPageDrag = (
  dragProgress: number,
  directionalVelocity: number,
): boolean => {
  const flickedForward =
    dragProgress >= DRAG_MIN_FLICK_PROGRESS &&
    directionalVelocity >= DRAG_FLICK_VELOCITY_PX_MS

  if (flickedForward) {
    return true
  }

  const flickedBack = directionalVelocity <= -DRAG_FLICK_VELOCITY_PX_MS
  return dragProgress >= DRAG_COMMIT_PROGRESS && !flickedBack
}

export const computeSettleDurationMs = (
  remainingProgress: number,
  releaseVelocity: number,
): number => {
  const clampedRemaining = Math.max(0, Math.min(1, remainingProgress))
  const velocityBoost = Math.max(0, Math.min(1.4, releaseVelocity)) * 160
  const rawDuration = clampedRemaining * DRAG_SETTLE_BASE_MS - velocityBoost
  return Math.round(
    Math.max(DRAG_SETTLE_MIN_MS, Math.min(DRAG_SETTLE_MAX_MS, rawDuration)),
  )
}
