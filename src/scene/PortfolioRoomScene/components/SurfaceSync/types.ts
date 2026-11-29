import type { MutableRefObject } from 'react'

import type { HeaderSectionId } from 'components/HeaderSection'

import type { SurfaceId } from '../../types'

export type SurfaceDomRefs = {
  root: HTMLDivElement | null
  outer: HTMLDivElement | null
  inner: HTMLDivElement | null
}

export type SurfaceTargetConfig = {
  id: SurfaceId
  position: [number, number, number]
  rotation: [number, number, number]
  distanceFactor: number
}

export type SurfaceSyncProps = {
  refsMap: MutableRefObject<Record<SurfaceId, SurfaceDomRefs>>
  activeSectionRef: MutableRefObject<HeaderSectionId>
  isMovingRef: MutableRefObject<boolean>
  isPortrait: boolean
}
