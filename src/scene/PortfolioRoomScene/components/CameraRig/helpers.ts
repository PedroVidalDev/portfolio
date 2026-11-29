import * as THREE from 'three'

import {
  DESKTOP_DISTANCE_RANGE,
  DESKTOP_MIN_ASPECT,
  DESKTOP_MIN_REFERENCE_ASPECT,
  PORTRAIT_DISTANCE_RANGE,
  PORTRAIT_MIN_ASPECT,
  PORTRAIT_REFERENCE_ASPECT,
} from './consts'

export const adjustCameraPositionForAspect = (
  position: THREE.Vector3,
  lookAt: THREE.Vector3,
  deltaVec: THREE.Vector3,
  aspect: number,
  isPortrait: boolean,
) => {
  if (isPortrait) {
    const ratio = THREE.MathUtils.clamp(
      PORTRAIT_REFERENCE_ASPECT / Math.max(aspect, PORTRAIT_MIN_ASPECT),
      PORTRAIT_DISTANCE_RANGE.min,
      PORTRAIT_DISTANCE_RANGE.max,
    )
    deltaVec.copy(position).sub(lookAt)
    position.copy(lookAt).addScaledVector(deltaVec, ratio)
  } else if (aspect < DESKTOP_MIN_REFERENCE_ASPECT) {
    const ratio = THREE.MathUtils.clamp(
      DESKTOP_MIN_REFERENCE_ASPECT / Math.max(aspect, DESKTOP_MIN_ASPECT),
      DESKTOP_DISTANCE_RANGE.min,
      DESKTOP_DISTANCE_RANGE.max,
    )
    deltaVec.copy(position).sub(lookAt)
    position.copy(lookAt).addScaledVector(deltaVec, ratio)
  }
}
