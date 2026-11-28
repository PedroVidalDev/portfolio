import * as THREE from 'three'
import type { HeaderSectionId } from 'components/HeaderSection'

export interface SceneWaypoint {
  id: HeaderSectionId
  progress: number
  position: [number, number, number]
  lookAt: [number, number, number]
  accent: string
  label: {
    pt: string
    en: string
  }
}

export const SCENE_WAYPOINTS: SceneWaypoint[] = [
  {
    id: 'home',
    progress: 0,
    position: [2.35, 1.98, 2.45],
    lookAt: [-0.25, 1.32, -1.65],
    accent: '#7b4dff',
    label: {
      pt: 'Quarto',
      en: 'Room',
    },
  },
  {
    id: 'experience',
    progress: 1 / 3,
    // Closer to the whiteboard; tiny z offset avoids exact 90deg CSS3D matrix collapse in Chromium
    position: [-1.88, 2.0, 0.08],
    lookAt: [-4.12, 2.0, 0.05],
    accent: '#b78cff',
    label: {
      pt: 'Lousa',
      en: 'Whiteboard',
    },
  },
  {
    id: 'projects',
    progress: 2 / 3,
    // Dead-center on the main center monitor at world [-0.55, 1.52, -2.62]
    position: [-0.55, 1.52, -1.3],
    lookAt: [-0.55, 1.52, -2.62],
    accent: '#ff7a1a',
    label: {
      pt: 'Monitor',
      en: 'Monitor',
    },
  },
  {
    id: 'contact',
    progress: 1,
    // Facing the floor contact panel at [1.28, 0.72, 2.45] with the dog right beside it
    position: [1.55, 0.8, 0.42],
    lookAt: [1.55, 0.72, 2.45],
    accent: '#33d1dc',
    label: {
      pt: 'Cachorro',
      en: 'Dog Corner',
    },
  },
]

// 3 exact spline segments so progress = 0, 1/3, 2/3, 1 land with 100% precision
// on the exact waypoint position and lookAt target (no arc-length drift!).
const POSITION_SEGMENTS: THREE.CatmullRomCurve3[] = [
  // Segment 0: Home (0) -> Whiteboard (1/3)
  new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(2.35, 1.98, 2.45),
      new THREE.Vector3(0.45, 2.12, 1.45),
      new THREE.Vector3(-1.88, 2.0, 0.08),
    ],
    false,
    'centripetal',
  ),
  // Segment 1: Whiteboard (1/3) -> Center Monitor (2/3)
  new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-1.88, 2.0, 0.08),
      new THREE.Vector3(-1.55, 1.92, -0.78),
      new THREE.Vector3(-0.55, 1.52, -1.3),
    ],
    false,
    'centripetal',
  ),
  // Segment 2: Center Monitor (2/3) -> Dog & Contact Floor Station (1)
  new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.55, 1.52, -1.3),
      new THREE.Vector3(0.95, 1.56, -0.25),
      new THREE.Vector3(1.55, 0.8, 0.42),
    ],
    false,
    'centripetal',
  ),
]

const LOOKAT_SEGMENTS: THREE.CatmullRomCurve3[] = [
  // Segment 0: Home -> Whiteboard
  new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.25, 1.32, -1.65),
      new THREE.Vector3(-2.55, 1.85, -0.55),
      new THREE.Vector3(-4.12, 2.0, 0.05),
    ],
    false,
    'centripetal',
  ),
  // Segment 1: Whiteboard -> Center Monitor
  new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-4.12, 2.0, 0.05),
      new THREE.Vector3(-2.25, 1.75, -1.7),
      new THREE.Vector3(-0.55, 1.52, -2.62),
    ],
    false,
    'centripetal',
  ),
  // Segment 2: Center Monitor -> Dog & Contact
  new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.55, 1.52, -2.62),
      new THREE.Vector3(1.15, 0.98, 1.15),
      new THREE.Vector3(1.55, 0.72, 2.45),
    ],
    false,
    'centripetal',
  ),
]

const sampleSegmentedCurve = (
  segments: THREE.CatmullRomCurve3[],
  progress: number,
  target: THREE.Vector3,
) => {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1)
  const scaled = clamped * segments.length
  const segIndex = Math.min(segments.length - 1, Math.floor(scaled))
  const localT =
    segIndex === segments.length - 1 && clamped === 1 ? 1 : scaled - segIndex

  // Smoothstep easing on each segment makes arrival & departure silky smooth
  const easedT = THREE.MathUtils.smoothstep(localT, 0, 1)
  segments[segIndex].getPoint(easedT, target)
}

export const getCameraPositionAt = (
  progress: number,
  target: THREE.Vector3,
) => {
  sampleSegmentedCurve(POSITION_SEGMENTS, progress, target)
}

export const getCameraLookAtAt = (progress: number, target: THREE.Vector3) => {
  sampleSegmentedCurve(LOOKAT_SEGMENTS, progress, target)
}

export const getSectionFromProgress = (progress: number): HeaderSectionId => {
  let closest = SCENE_WAYPOINTS[0]
  let minDist = Infinity

  for (const wp of SCENE_WAYPOINTS) {
    const dist = Math.abs(progress - wp.progress)
    if (dist < minDist) {
      minDist = dist
      closest = wp
    }
  }

  return closest.id
}

export const getProgressForSection = (sectionId: HeaderSectionId): number => {
  const found = SCENE_WAYPOINTS.find((wp) => wp.id === sectionId)
  return found ? found.progress : 0
}
