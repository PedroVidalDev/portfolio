import * as THREE from 'three'

import type { HeaderSectionId } from 'components/HeaderSection'

import {
  DESKTOP_LOOK_SEGMENTS,
  DESKTOP_POS_SEGMENTS,
  INTERACTIVE_INPUT_TAGS,
  PORTRAIT_LOOK_SEGMENTS,
  PORTRAIT_POS_SEGMENTS,
  SCENE_WAYPOINTS,
} from './consts'
import type { SceneWaypoint } from './types'

export const detectPortrait = (): boolean => {
  if (typeof window === 'undefined') return false
  return (
    window.innerWidth <= 860 || window.innerHeight > window.innerWidth * 1.05
  )
}

export const canElementScroll = (
  element: HTMLElement | null,
  deltaY: number,
): boolean => {
  let node: HTMLElement | null = element
  while (node && node !== document.body) {
    if (node.tagName === 'IFRAME') {
      return true
    }
    if (node.classList.contains('embedded-scrollable')) {
      const hasOverflow = node.scrollHeight > node.clientHeight + 2
      if (!hasOverflow) return false
      if (
        deltaY > 0 &&
        node.scrollTop + node.clientHeight < node.scrollHeight - 2
      ) {
        return true
      }
      if (deltaY < 0 && node.scrollTop > 2) {
        return true
      }
      return false
    }
    node = node.parentElement
  }
  return false
}

export const isInsideInteractiveInput = (
  element: HTMLElement | null,
): boolean => {
  let node: HTMLElement | null = element
  while (node && node !== document.body) {
    if (INTERACTIVE_INPUT_TAGS.includes(node.tagName)) {
      return true
    }
    node = node.parentElement
  }
  return false
}

const sampleSegmentedCurve = (
  segments: THREE.CatmullRomCurve3[],
  progress: number,
  target: THREE.Vector3,
) => {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1)
  const scaled = clamped * segments.length
  const segIndex = Math.min(segments.length - 1, Math.floor(scaled))
  const localT =
    segIndex === segments.length - 1 && clamped === 1 ? 1 : scaled - segIndex

  const easedT = THREE.MathUtils.smoothstep(localT, 0, 1)
  segments[segIndex].getPoint(easedT, target)
}

export const getCameraPositionAt = (
  progress: number,
  target: THREE.Vector3,
  isPortrait = false,
) => {
  sampleSegmentedCurve(
    isPortrait ? PORTRAIT_POS_SEGMENTS : DESKTOP_POS_SEGMENTS,
    progress,
    target,
  )
}

export const getCameraLookAtAt = (
  progress: number,
  target: THREE.Vector3,
  isPortrait = false,
) => {
  sampleSegmentedCurve(
    isPortrait ? PORTRAIT_LOOK_SEGMENTS : DESKTOP_LOOK_SEGMENTS,
    progress,
    target,
  )
}

export const getClosestWaypoint = (
  progress: number,
): { waypoint: SceneWaypoint; distance: number } => {
  let closest = SCENE_WAYPOINTS[0]
  let minDist = Infinity

  for (const wp of SCENE_WAYPOINTS) {
    const dist = Math.abs(progress - wp.progress)
    if (dist < minDist) {
      minDist = dist
      closest = wp
    }
  }

  return { waypoint: closest, distance: minDist }
}

export const getSectionFromProgress = (progress: number): HeaderSectionId => {
  return getClosestWaypoint(progress).waypoint.id
}

export const getProgressForSection = (sectionId: HeaderSectionId): number => {
  const found = SCENE_WAYPOINTS.find((wp) => wp.id === sectionId)
  return found ? found.progress : 0
}
