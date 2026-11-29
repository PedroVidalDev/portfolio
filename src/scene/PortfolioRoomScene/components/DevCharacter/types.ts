import type * as THREE from 'three'

export type HairShade = 'dark' | 'mid' | 'light'

export type HairStrandSpec = {
  pts: [number, number, number][]
  r: number
  shade: HairShade
}

export type DevCharacterGeometries = {
  headGeo: THREE.LatheGeometry
  torsoGeo: THREE.LatheGeometry
  leftStringGeo: THREE.TubeGeometry
  rightStringGeo: THREE.TubeGeometry
  cableGeo: THREE.TubeGeometry
  hairStrands: { geo: THREE.TubeGeometry; shade: HairShade }[]
}
