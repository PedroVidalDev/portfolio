import type * as THREE from 'three'

export type DogAndContactStationProps = {
  isActive: boolean
  isPortrait: boolean
  onFocusStation: () => void
}

export type DogGeometries = {
  tailGeo: THREE.TubeGeometry
  smileLeftGeo: THREE.TubeGeometry
  smileRightGeo: THREE.TubeGeometry
  bodyGeo: THREE.LatheGeometry
}
