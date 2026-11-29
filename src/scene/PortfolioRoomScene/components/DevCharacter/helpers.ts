import * as THREE from 'three'

import {
  HAIR_SPECS,
  HEAD_PROFILE_POINTS,
  HEADSET_CABLE_POINTS,
  LEFT_STRING_POINTS,
  RIGHT_STRING_POINTS,
  TORSO_PROFILE_POINTS,
} from './consts'
import type { DevCharacterGeometries } from './types'

export const createHairStrandGeometry = (
  points: [number, number, number][],
  baseRadius: number,
  tipRadius = 0.004,
  tubularSegments = 18,
  radialSegments = 10,
): THREE.TubeGeometry => {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
  )
  const geo = new THREE.TubeGeometry(
    curve,
    tubularSegments,
    1,
    radialSegments,
    false,
  )

  const pos = geo.attributes.position
  const v = new THREE.Vector3()
  const c = new THREE.Vector3()

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments
    curve.getPointAt(t, c)
    const radius =
      baseRadius *
        Math.pow(1 - t, 0.72) *
        (0.85 + Math.sin(t * Math.PI) * 0.25) +
      tipRadius * t

    for (let j = 0; j <= radialSegments; j++) {
      const idx = i * (radialSegments + 1) + j
      v.fromBufferAttribute(pos, idx)
      v.sub(c).multiplyScalar(radius).add(c)
      pos.setXYZ(idx, v.x, v.y, v.z)
    }
  }

  geo.computeVertexNormals()
  return geo
}

export const createDevCharacterGeometries = (): DevCharacterGeometries => {
  const headGeo = new THREE.LatheGeometry(
    HEAD_PROFILE_POINTS.map(([x, y]) => new THREE.Vector2(x, y)),
    36,
  )

  const torsoGeo = new THREE.LatheGeometry(
    TORSO_PROFILE_POINTS.map(([x, y]) => new THREE.Vector2(x, y)),
    36,
  )

  const leftStringCurve = new THREE.CatmullRomCurve3(
    LEFT_STRING_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const rightStringCurve = new THREE.CatmullRomCurve3(
    RIGHT_STRING_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const leftStringGeo = new THREE.TubeGeometry(
    leftStringCurve,
    16,
    0.007,
    8,
    false,
  )
  const rightStringGeo = new THREE.TubeGeometry(
    rightStringCurve,
    16,
    0.007,
    8,
    false,
  )

  const cableCurve = new THREE.CatmullRomCurve3(
    HEADSET_CABLE_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  )
  const cableGeo = new THREE.TubeGeometry(cableCurve, 14, 0.0055, 8, false)

  const hairStrands = HAIR_SPECS.map((spec) => ({
    geo: createHairStrandGeometry(spec.pts, spec.r),
    shade: spec.shade,
  }))

  return {
    headGeo,
    torsoGeo,
    leftStringGeo,
    rightStringGeo,
    cableGeo,
    hairStrands,
  }
}

export const disposeDevCharacterGeometries = (
  geometries: DevCharacterGeometries,
) => {
  geometries.headGeo.dispose()
  geometries.torsoGeo.dispose()
  geometries.leftStringGeo.dispose()
  geometries.rightStringGeo.dispose()
  geometries.cableGeo.dispose()
  geometries.hairStrands.forEach((h) => h.geo.dispose())
}
