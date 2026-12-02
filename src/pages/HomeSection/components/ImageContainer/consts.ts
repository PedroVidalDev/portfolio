import type { ComicBurstVariant } from 'components/ComicBurst'

export const SOUND_FX_POOL: Array<{
  text: string
  variant: ComicBurstVariant
}> = [
  { text: 'THWIP!', variant: 'red' },
  { text: 'POW!', variant: 'yellow' },
  { text: 'CODE!', variant: 'purple' },
  { text: 'ZAP!', variant: 'cyan' },
  { text: 'SHIP IT!', variant: 'yellow' },
  { text: 'BAM!', variant: 'red' },
]

export const BURST_LIFETIME_MS = 950
