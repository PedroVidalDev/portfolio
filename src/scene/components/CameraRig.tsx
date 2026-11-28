import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { HeaderSectionId } from 'components/HeaderSection'
import {
  getCameraLookAtAt,
  getCameraPositionAt,
  getSectionFromProgress,
} from '../waypoints'

interface CameraRigProps {
  targetProgressRef: React.MutableRefObject<number>
  currentProgressRef: React.MutableRefObject<number>
  isMovingRef: React.MutableRefObject<boolean>
  isPortrait: boolean
  onMotionUpdate: (
    intensity: number,
    velocityX: number,
    progress: number,
  ) => void
  onSectionReach: (section: HeaderSectionId) => void
}

const _pos = new THREE.Vector3()
const _look = new THREE.Vector3()
const _prevPos = new THREE.Vector3()
const _deltaVec = new THREE.Vector3()
const _rightVec = new THREE.Vector3()

export const CameraRig = ({
  targetProgressRef,
  currentProgressRef,
  isMovingRef,
  isPortrait,
  onMotionUpdate,
  onSectionReach,
}: CameraRigProps) => {
  const { camera, size } = useThree()
  const initializedRef = useRef(false)
  const smoothSpeedRef = useRef(0)
  const smoothDirXRef = useRef(0)
  const lastSectionRef = useRef<HeaderSectionId>('home')

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)

    const diff = targetProgressRef.current - currentProgressRef.current
    if (Math.abs(diff) < 0.00025) {
      currentProgressRef.current = targetProgressRef.current
    } else {
      const nextProgress = THREE.MathUtils.damp(
        currentProgressRef.current,
        targetProgressRef.current,
        4.8,
        delta,
      )
      currentProgressRef.current = THREE.MathUtils.clamp(nextProgress, 0, 1)
    }

    getCameraPositionAt(currentProgressRef.current, _pos, isPortrait)
    getCameraLookAtAt(currentProgressRef.current, _look, isPortrait)

    const aspect = size.width / Math.max(size.height, 1)
    const baseFov = isPortrait ? 52 : 46

    // Fine-tune distance dynamically based on horizontal aspect so embedded 3D panels
    // always fill ~88% of viewport width without ever clipping on any phone/tablet!
    if (isPortrait) {
      // Portrait path is calibrated for aspect 0.462 (390x844); scale distance inversely with aspect
      const ratio = THREE.MathUtils.clamp(
        0.462 / Math.max(aspect, 0.35),
        0.72,
        1.25,
      )
      _deltaVec.copy(_pos).sub(_look)
      _pos.copy(_look).addScaledVector(_deltaVec, ratio)
    } else if (aspect < 1.38) {
      const ratio = THREE.MathUtils.clamp(
        1.38 / Math.max(aspect, 0.85),
        1,
        1.42,
      )
      _deltaVec.copy(_pos).sub(_look)
      _pos.copy(_look).addScaledVector(_deltaVec, ratio)
    }

    if (!initializedRef.current) {
      camera.position.copy(_pos)
      _prevPos.copy(_pos)
      initializedRef.current = true
    } else {
      _prevPos.copy(camera.position)
      camera.position.copy(_pos)
    }

    camera.lookAt(_look)

    _deltaVec.copy(camera.position).sub(_prevPos)
    const speed = delta > 0 ? _deltaVec.length() / delta : 0

    _rightVec.set(1, 0, 0).applyQuaternion(camera.quaternion)
    const lateralSpeed = delta > 0 ? _deltaVec.dot(_rightVec) / delta : 0

    isMovingRef.current = Math.abs(diff) > 0.004 || speed > 0.14

    const targetIntensity = THREE.MathUtils.clamp((speed - 0.1) / 3.0, 0, 1)
    smoothSpeedRef.current = THREE.MathUtils.damp(
      smoothSpeedRef.current,
      targetIntensity,
      10,
      delta,
    )
    if (smoothSpeedRef.current < 0.005 && targetIntensity === 0) {
      smoothSpeedRef.current = 0
    }

    smoothDirXRef.current = THREE.MathUtils.damp(
      smoothDirXRef.current,
      THREE.MathUtils.clamp(lateralSpeed / 3.5, -1, 1),
      9,
      delta,
    )

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = baseFov + smoothSpeedRef.current * 6.5
      if (Math.abs(camera.fov - targetFov) > 0.015) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 8, delta)
        camera.updateProjectionMatrix()
      } else if (camera.fov !== targetFov) {
        camera.fov = targetFov
        camera.updateProjectionMatrix()
      }
    }

    onMotionUpdate(
      smoothSpeedRef.current,
      smoothDirXRef.current,
      currentProgressRef.current,
    )

    const nextSection = getSectionFromProgress(currentProgressRef.current)
    if (nextSection !== lastSectionRef.current) {
      lastSectionRef.current = nextSection
      onSectionReach(nextSection)
    }
  })

  return null
}
