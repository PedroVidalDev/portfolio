import * as THREE from 'three'

import {
  DOG_BODY_PROFILE_POINTS,
  DOG_SMILE_LEFT_POINTS,
  DOG_SMILE_RIGHT_POINTS,
  DOG_TAIL_POINTS,
} from './consts'
import type { DogGeometries } from './types'

export const createDogGeometries = (): DogGeometries => {
  const tailCurve = new THREE.CatmullRomCurve3(
    DOG_TAIL_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const tailGeo = new THREE.TubeGeometry(tailCurve, 24, 0.044, 16, false)

  const smileLeft = new THREE.CatmullRomCurve3(
    DOG_SMILE_LEFT_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const smileRight = new THREE.CatmullRomCurve3(
    DOG_SMILE_RIGHT_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const smileLeftGeo = new THREE.TubeGeometry(smileLeft, 12, 0.005, 8, false)
  const smileRightGeo = new THREE.TubeGeometry(smileRight, 12, 0.005, 8, false)

  const bodyGeo = new THREE.LatheGeometry(
    DOG_BODY_PROFILE_POINTS.map(([x, y]) => new THREE.Vector2(x, y)),
    32,
  )

  return { tailGeo, smileLeftGeo, smileRightGeo, bodyGeo }
}

export const disposeDogGeometries = (dogGeometries: DogGeometries) => {
  dogGeometries.tailGeo.dispose()
  dogGeometries.smileLeftGeo.dispose()
  dogGeometries.smileRightGeo.dispose()
  dogGeometries.bodyGeo.dispose()
}
