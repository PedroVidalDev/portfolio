import * as THREE from 'three'

import { CAMERA_MULTIPLIERS, CSS_WORLD_SCALE } from './consts'
import type { SurfaceTargetConfig } from './types'

const _euler = new THREE.Euler()
const _quat = new THREE.Quaternion()
const _scale = new THREE.Vector3(1, 1, 1)

const epsilon = (value: number) => (Math.abs(value) < 1e-10 ? 0 : value)

const getCSSMatrix = (
  matrix: THREE.Matrix4,
  multipliers: number[],
  prepend = '',
) => {
  let matrix3d = 'matrix3d('
  for (let i = 0; i !== 16; i++) {
    matrix3d +=
      epsilon(multipliers[i] * matrix.elements[i]) + (i !== 15 ? ',' : ')')
  }
  return prepend + matrix3d
}

export const getCameraCSSMatrix = (matrix: THREE.Matrix4) =>
  getCSSMatrix(matrix, CAMERA_MULTIPLIERS)

export const getObjectCSSMatrix = (matrix: THREE.Matrix4, scale: number) =>
  getCSSMatrix(
    matrix,
    [
      scale,
      scale,
      scale,
      1,
      -scale,
      -scale,
      -scale,
      -1,
      scale,
      scale,
      scale,
      1,
      CSS_WORLD_SCALE,
      CSS_WORLD_SCALE,
      CSS_WORLD_SCALE,
      1,
    ],
    'translate(-50%,-50%)',
  )

export const buildSurfaceWorldMatrices = (
  configs: SurfaceTargetConfig[],
): Record<string, THREE.Matrix4> => {
  const map: Record<string, THREE.Matrix4> = {}
  for (const cfg of configs) {
    const m = new THREE.Matrix4()
    _euler.set(cfg.rotation[0], cfg.rotation[1], cfg.rotation[2])
    _quat.setFromEuler(_euler)
    m.compose(
      new THREE.Vector3(cfg.position[0], cfg.position[1], cfg.position[2]),
      _quat,
      _scale,
    )
    map[cfg.id] = m
  }
  return map
}
