import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { HeaderSectionId } from 'components/HeaderSection'

export interface SurfaceDomRefs {
  root: HTMLDivElement | null
  outer: HTMLDivElement | null
  inner: HTMLDivElement | null
}

interface SurfaceTargetConfig {
  id: 'experience' | 'projects' | 'contact'
  position: [number, number, number]
  rotation: [number, number, number]
  distanceFactor: number
}

// Multiplying CSS3D world space by 400 keeps the exact same perspective projection
// while keeping the inner element scale around ~1.0 (instead of ~0.002).
// This prevents Chromium float32 compositor jitter and blurry text on hover!
const CSS_WORLD_SCALE = 400

const SURFACE_CONFIGS: SurfaceTargetConfig[] = [
  {
    id: 'experience',
    position: [-4.088, 2.0, 0.05],
    rotation: [0, Math.PI / 2 - 0.008, 0],
    distanceFactor: 1.06,
  },
  {
    id: 'projects',
    position: [-0.55, 1.52, -2.588],
    rotation: [0, 0, 0],
    distanceFactor: 0.64,
  },
  {
    id: 'contact',
    position: [1.28, 0.72, 2.416],
    rotation: [0, Math.PI, 0],
    distanceFactor: 0.78,
  },
]

const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const _v3 = new THREE.Vector3()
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

const CAMERA_MULTIPLIERS = [
  1,
  -1,
  1,
  1,
  1,
  -1,
  1,
  1,
  1,
  -1,
  1,
  1,
  CSS_WORLD_SCALE,
  -CSS_WORLD_SCALE,
  CSS_WORLD_SCALE,
  1,
]

const getCameraCSSMatrix = (matrix: THREE.Matrix4) =>
  getCSSMatrix(matrix, CAMERA_MULTIPLIERS)

const getObjectCSSMatrix = (matrix: THREE.Matrix4, scale: number) =>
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

interface SurfaceSyncProps {
  refsMap: React.MutableRefObject<
    Record<'experience' | 'projects' | 'contact', SurfaceDomRefs>
  >
  activeSectionRef: React.MutableRefObject<HeaderSectionId>
  isMovingRef: React.MutableRefObject<boolean>
}

export const SurfaceSync = ({
  refsMap,
  activeSectionRef,
  isMovingRef,
}: SurfaceSyncProps) => {
  const { camera, size } = useThree()
  const lastSignatureRef = useRef('')

  const worldMatricesRef = useRef<Record<string, THREE.Matrix4> | null>(null)
  if (!worldMatricesRef.current) {
    const map: Record<string, THREE.Matrix4> = {}
    for (const cfg of SURFACE_CONFIGS) {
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
    worldMatricesRef.current = map
  }

  useEffect(() => {
    lastSignatureRef.current = ''
  }, [size.width, size.height])

  useFrame(() => {
    const matrices = worldMatricesRef.current
    if (!matrices) return

    camera.updateMatrixWorld()

    const moving = isMovingRef.current
    const activeSection = activeSectionRef.current

    for (const cfg of SURFACE_CONFIGS) {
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
    const sig = `${size.width}:${size.height}:${fov.toFixed(2)}:${cm[0].toFixed(4)}:${cm[2].toFixed(4)}:${cm[5].toFixed(4)}:${cm[12].toFixed(4)}:${cm[13].toFixed(4)}:${cm[14].toFixed(4)}`
    if (sig === lastSignatureRef.current) return
    lastSignatureRef.current = sig

    const camTransform = `translateZ(${fov}px)${getCameraCSSMatrix(camera.matrixWorldInverse)}translate(${widthHalf}px,${heightHalf}px)`
    _v2.setFromMatrixPosition(camera.matrixWorld)
    camera.getWorldDirection(_v3)

    for (const cfg of SURFACE_CONFIGS) {
      const refs = refsMap.current[cfg.id]
      if (!refs?.root || !refs?.outer || !refs?.inner) continue

      const objMatrix = matrices[cfg.id]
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
