import type { ComicBurstVariant } from 'components/ComicBurst'

export interface FloatingBurst {
  id: number
  x: number
  y: number
  text: string
  variant: ComicBurstVariant
  rotation: number
}
