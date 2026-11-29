import type { MutableRefObject } from 'react'

import type { HeaderSectionId } from 'components/HeaderSection'

export type CameraRigProps = {
  targetProgressRef: MutableRefObject<number>
  currentProgressRef: MutableRefObject<number>
  isMovingRef: MutableRefObject<boolean>
  isPortrait: boolean
  onMotionUpdate: (
    intensity: number,
    velocityX: number,
    progress: number,
  ) => void
  onSectionReach: (section: HeaderSectionId) => void
}
