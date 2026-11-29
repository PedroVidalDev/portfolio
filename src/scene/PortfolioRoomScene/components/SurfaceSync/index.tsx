import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

import { DESKTOP_SURFACE_CONFIGS, PORTRAIT_SURFACE_CONFIGS } from './consts'
import {
  buildSurfaceWorldMatrices,
  getCameraCSSMatrix,
  getObjectCSSMatrix,
} from './helpers'
import type { SurfaceSyncProps } from './types'

const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const _v3 = new THREE.Vector3()

export const SurfaceSync = ({
  refsMap,
  activeSectionRef,
  isMovingRef,
  isPortrait,
}: SurfaceSyncProps) => {
  const { camera, size } = useThree()
  const lastSignatureRef = useRef('')

  const configs = isPortrait
    ? PORTRAIT_SURFACE_CONFIGS
    : DESKTOP_SURFACE_CONFIGS

  const worldMatrices = useMemo(
    () => buildSurfaceWorldMatrices(configs),
    [configs],
  )

  useEffect(() => {
    lastSignatureRef.current = ''
  }, [size.width, size.height, isPortrait])

  useFrame(() => {
    camera.updateMatrixWorld()

    const moving = isMovingRef.current
    const activeSection = activeSectionRef.current

    for (const cfg of configs) {
      const refs = refsMap.current[cfg.id]
      if (!refs?.inner) continue
      const desiredPointer =
        !moving && activeSection === cfg.id ? 'auto' : 'none'
      if (refs.inner.style.pointerEvents !== desiredPointer) {
        refs.inner.style.pointerEvents = desiredPointer
      }
    }

    const widthHalf = size.width / 2
    const heightHalf = size.height / 2
    const fov = camera.projectionMatrix.elements[5] * heightHalf

    const cm = camera.matrixWorldInverse.elements
    const sig = `${isPortrait ? 1 : 0}:${size.width}:${size.height}:${fov.toFixed(2)}:${cm[0].toFixed(4)}:${cm[2].toFixed(4)}:${cm[5].toFixed(4)}:${cm[12].toFixed(4)}:${cm[13].toFixed(4)}:${cm[14].toFixed(4)}`
    if (sig === lastSignatureRef.current) return
    lastSignatureRef.current = sig

    const camTransform = `translateZ(${fov}px)${getCameraCSSMatrix(camera.matrixWorldInverse)}translate(${widthHalf}px,${heightHalf}px)`
    _v2.setFromMatrixPosition(camera.matrixWorld)
    camera.getWorldDirection(_v3)

    for (const cfg of configs) {
      const refs = refsMap.current[cfg.id]
      if (!refs?.root || !refs?.outer || !refs?.inner) continue

      const objMatrix = worldMatrices[cfg.id]
      _v1.setFromMatrixPosition(objMatrix)
      const dist = _v1.distanceTo(_v2)

      const behind = _v1.clone().sub(_v2).angleTo(_v3) > Math.PI / 2
      const desiredDisplay = behind ? 'none' : 'block'
      if (refs.root.style.display !== desiredDisplay) {
        refs.root.style.display = desiredDisplay
      }
      if (behind) continue

      refs.root.style.zIndex = String(Math.max(1, Math.round(100 - dist * 5)))
      refs.root.style.width = `${size.width}px`
      refs.root.style.height = `${size.height}px`
      refs.root.style.perspective = `${fov}px`

      refs.outer.style.width = `${size.width}px`
      refs.outer.style.height = `${size.height}px`
      refs.outer.style.transform = camTransform

      refs.inner.style.transform = getObjectCSSMatrix(
        objMatrix,
        cfg.distanceFactor,
      )
    }
  })

  return null
}
