import type { SurfaceTargetConfig } from './types'

export const CSS_WORLD_SCALE = 400

export const DESKTOP_SURFACE_CONFIGS: SurfaceTargetConfig[] = [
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

export const PORTRAIT_SURFACE_CONFIGS: SurfaceTargetConfig[] = [
  {
    id: 'experience',
    position: [-4.088, 2.0, 0.05],
    rotation: [0, Math.PI / 2 - 0.008, 0],
    distanceFactor: 1.535,
  },
  {
    id: 'projects',
    position: [-0.55, 1.68, -2.588],
    rotation: [0, 0, 0],
    distanceFactor: 1.027,
  },
  {
    id: 'contact',
    position: [1.55, 1.02, 2.416],
    rotation: [0, Math.PI, 0],
    distanceFactor: 1.2,
  },
]

export const CAMERA_MULTIPLIERS = [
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
