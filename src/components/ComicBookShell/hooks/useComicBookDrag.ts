import {
  type DragEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import type {
  ComicPageFlipHandle,
  FoldControlState,
  FoldDirection,
} from 'components/ComicPageFlip'
import type { HeaderSectionId } from 'components/HeaderSection'

import {
  CORNER_PEEL_INITIAL_PROGRESS,
  DRAG_ANCHOR_SMOOTHING,
  DRAG_HORIZONTAL_RATIO,
  DRAG_START_THRESHOLD_PX,
  DRAG_VELOCITY_STALE_MS,
  DRAG_VERTICAL_ABORT_RATIO,
} from '../consts'
import {
  computeDragSpan,
  computeNormalizedAnchorY,
  computeSettleDurationMs,
  isCornerPeelHandle,
  isInteractiveDragBlocker,
  shouldCommitPageDrag,
} from '../helpers'
import type {
  SettleInteractiveDragParams,
  StartInteractiveDragParams,
} from '../types'

interface UseComicBookDragParams {
  stageRef: RefObject<HTMLDivElement | null>
  prevSection: HeaderSectionId | null
  nextSection: HeaderSectionId | null
  isFlipping: boolean
  flipHandleRef: RefObject<ComicPageFlipHandle | null>
  startInteractiveDrag: (params: StartInteractiveDragParams) => number
  settleInteractiveDrag: (params: SettleInteractiveDragParams) => void
}

interface ActiveGestureState {
  pointerId: number
  startX: number
  startY: number
  lastX: number
  lastTime: number
  velocityX: number
  startedFromCorner: boolean
  stageRect: DOMRect
  dragSpan: number
  smoothedAnchorY: number
  locked: boolean
  direction: FoldDirection | null
  targetSection: HeaderSectionId | null
  sessionId: number | null
  dragProgress: number
}

export const useComicBookDrag = ({
  stageRef,
  prevSection,
  nextSection,
  isFlipping,
  flipHandleRef,
  startInteractiveDrag,
  settleInteractiveDrag,
}: UseComicBookDragParams) => {
  const [isDragging, setIsDragging] = useState(false)

  const gestureRef = useRef<ActiveGestureState | null>(null)
  const liveFrameRef = useRef<FoldControlState | null>(null)
  const suppressNextClickRef = useRef(false)
  const detachListenersRef = useRef<(() => void) | null>(null)

  const releasePointerCaptureSafe = useCallback(
    (pointerId: number) => {
      const stage = stageRef.current
      if (!stage) {
        return
      }
      try {
        if (stage.hasPointerCapture(pointerId)) {
          stage.releasePointerCapture(pointerId)
        }
      } catch {
        // Ignore if capture was already released by the browser
      }
    },
    [stageRef],
  )

  const detachWindowListeners = useCallback(() => {
    detachListenersRef.current?.()
    detachListenersRef.current = null
  }, [])

  const finishGesture = useCallback(
    (cancelled: boolean) => {
      const gesture = gestureRef.current
      if (!gesture) {
        return
      }

      gestureRef.current = null
      detachWindowListeners()
      releasePointerCaptureSafe(gesture.pointerId)

      if (!gesture.locked || !gesture.direction || !gesture.targetSection) {
        return
      }

      setIsDragging(false)
      window.setTimeout(() => {
        suppressNextClickRef.current = false
      }, 0)

      const { direction, targetSection, sessionId, dragProgress } = gesture
      if (sessionId === null) {
        return
      }

      const isStaleVelocity =
        performance.now() - gesture.lastTime > DRAG_VELOCITY_STALE_MS
      const directionalVelocity = isStaleVelocity
        ? 0
        : direction === 'forward'
          ? -gesture.velocityX
          : gesture.velocityX

      const shouldCommit =
        !cancelled && shouldCommitPageDrag(dragProgress, directionalVelocity)
      const currentFoldProgress =
        direction === 'forward' ? dragProgress : 1 - dragProgress
      const targetFoldProgress = shouldCommit
        ? direction === 'forward'
          ? 1
          : 0
        : direction === 'forward'
          ? 0
          : 1
      const remaining = Math.abs(targetFoldProgress - currentFoldProgress)
      const settleDurationMs = computeSettleDurationMs(
        remaining,
        shouldCommit ? directionalVelocity : -directionalVelocity,
      )

      settleInteractiveDrag({
        sessionId,
        targetSection,
        direction,
        targetFoldProgress,
        durationMs: settleDurationMs,
        committed: shouldCommit,
      })
    },
    [detachWindowListeners, releasePointerCaptureSafe, settleInteractiveDrag],
  )

  const handleWindowPointerMove = useCallback(
    (event: PointerEvent) => {
      const gesture = gestureRef.current
      if (!gesture || gesture.pointerId !== event.pointerId) {
        return
      }

      if (event.pointerType === 'mouse' && (event.buttons & 1) === 0) {
        finishGesture(false)
        return
      }

      const dx = event.clientX - gesture.startX
      const dy = event.clientY - gesture.startY
      const now = performance.now()

      if (!gesture.locked) {
        const absDx = Math.abs(dx)
        const absDy = Math.abs(dy)

        if (
          absDy >= DRAG_START_THRESHOLD_PX &&
          absDy >= absDx * DRAG_VERTICAL_ABORT_RATIO
        ) {
          gestureRef.current = null
          detachWindowListeners()
          return
        }

        if (
          absDx < DRAG_START_THRESHOLD_PX ||
          absDx <= absDy * DRAG_HORIZONTAL_RATIO
        ) {
          return
        }

        const direction: FoldDirection = dx < 0 ? 'forward' : 'backward'
        const targetSection =
          direction === 'forward' ? nextSection : prevSection

        if (!targetSection) {
          gestureRef.current = null
          detachWindowListeners()
          return
        }

        const cornerOffset =
          gesture.startedFromCorner && direction === 'forward'
            ? CORNER_PEEL_INITIAL_PROGRESS
            : 0
        const rawProgress = Math.abs(dx) / gesture.dragSpan + cornerOffset
        const dragProgress = Math.max(0, Math.min(1, rawProgress))
        const foldProgress =
          direction === 'forward' ? dragProgress : 1 - dragProgress
        const anchorY = gesture.startedFromCorner
          ? 0.9
          : computeNormalizedAnchorY(event.clientY, gesture.stageRect)
        const initialDt = Math.max(1, now - gesture.lastTime)
        const initialVelocity = initialDt < 120 ? dx / initialDt : 0

        gesture.locked = true
        gesture.direction = direction
        gesture.targetSection = targetSection
        gesture.dragProgress = dragProgress
        gesture.smoothedAnchorY = anchorY
        gesture.lastX = event.clientX
        gesture.lastTime = now
        gesture.velocityX = initialVelocity

        suppressNextClickRef.current = true
        liveFrameRef.current = { foldProgress, anchorY }
        window.getSelection()?.removeAllRanges()

        try {
          stageRef.current?.setPointerCapture(event.pointerId)
        } catch {
          // Ignore if pointer capture is unavailable
        }

        const sessionId = startInteractiveDrag({
          direction,
          targetSection,
          initialFoldProgress: foldProgress,
          initialAnchorY: anchorY,
        })
        gesture.sessionId = sessionId
        setIsDragging(true)
        return
      }

      const dt = now - gesture.lastTime
      if (dt > 0 && dt < 120) {
        const instantVelocity = (event.clientX - gesture.lastX) / dt
        gesture.velocityX = gesture.velocityX * 0.45 + instantVelocity * 0.55
      }
      gesture.lastX = event.clientX
      gesture.lastTime = now

      const direction = gesture.direction
      if (!direction) {
        return
      }

      const cornerOffset =
        gesture.startedFromCorner && direction === 'forward'
          ? CORNER_PEEL_INITIAL_PROGRESS
          : 0
      const directionalDistance = direction === 'forward' ? -dx : dx
      const dragProgress = Math.max(
        0,
        Math.min(1, directionalDistance / gesture.dragSpan + cornerOffset),
      )
      gesture.dragProgress = dragProgress

      const rawAnchorY = computeNormalizedAnchorY(
        event.clientY,
        gesture.stageRect,
      )
      gesture.smoothedAnchorY +=
        (rawAnchorY - gesture.smoothedAnchorY) * DRAG_ANCHOR_SMOOTHING

      const foldProgress =
        direction === 'forward' ? dragProgress : 1 - dragProgress
      liveFrameRef.current = {
        foldProgress,
        anchorY: gesture.smoothedAnchorY,
      }
      flipHandleRef.current?.setDragFrame(foldProgress, gesture.smoothedAnchorY)
    },
    [
      detachWindowListeners,
      finishGesture,
      flipHandleRef,
      nextSection,
      prevSection,
      stageRef,
      startInteractiveDrag,
    ],
  )

  const handleWindowPointerUp = useCallback(
    (event: PointerEvent) => {
      const gesture = gestureRef.current
      if (!gesture || gesture.pointerId !== event.pointerId) {
        return
      }
      finishGesture(false)
    },
    [finishGesture],
  )

  const handleWindowPointerCancel = useCallback(
    (event: PointerEvent) => {
      const gesture = gestureRef.current
      if (!gesture || gesture.pointerId !== event.pointerId) {
        return
      }
      finishGesture(true)
    },
    [finishGesture],
  )

  const handleWindowBlur = useCallback(() => {
    if (gestureRef.current) {
      finishGesture(true)
    }
  }, [finishGesture])

  useEffect(() => {
    return () => {
      detachWindowListeners()
    }
  }, [detachWindowListeners])

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (isFlipping) {
        return
      }
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return
      }
      if (!prevSection && !nextSection) {
        return
      }
      if (isInteractiveDragBlocker(event.target)) {
        return
      }

      const stage = stageRef.current
      if (!stage) {
        return
      }

      detachWindowListeners()

      const stageRect = stage.getBoundingClientRect()
      const startedFromCorner = isCornerPeelHandle(event.target)

      gestureRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastTime: performance.now(),
        velocityX: 0,
        startedFromCorner,
        stageRect,
        dragSpan: computeDragSpan(stageRect.width),
        smoothedAnchorY: startedFromCorner
          ? 0.9
          : computeNormalizedAnchorY(event.clientY, stageRect),
        locked: false,
        direction: null,
        targetSection: null,
        sessionId: null,
        dragProgress: 0,
      }

      window.addEventListener('pointermove', handleWindowPointerMove)
      window.addEventListener('pointerup', handleWindowPointerUp)
      window.addEventListener('pointercancel', handleWindowPointerCancel)
      window.addEventListener('blur', handleWindowBlur)

      detachListenersRef.current = () => {
        window.removeEventListener('pointermove', handleWindowPointerMove)
        window.removeEventListener('pointerup', handleWindowPointerUp)
        window.removeEventListener('pointercancel', handleWindowPointerCancel)
        window.removeEventListener('blur', handleWindowBlur)
      }
    },
    [
      detachWindowListeners,
      handleWindowBlur,
      handleWindowPointerCancel,
      handleWindowPointerMove,
      handleWindowPointerUp,
      isFlipping,
      nextSection,
      prevSection,
      stageRef,
    ],
  )

  const onClickCapture = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      event.preventDefault()
      event.stopPropagation()
      suppressNextClickRef.current = false
    }
  }, [])

  const onDragStart = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }, [])

  return {
    isDragging,
    liveFrameRef,
    dragHandlers: {
      onPointerDown,
      onClickCapture,
      onDragStart,
    },
  }
}
