import type { ProfileStickerItem, StickerTone } from './types'

export const STICKER_TONE_CONFIG: Record<
  StickerTone,
  { background: string; color: string; iconColor: 'COMIC_INK' | 'COMIC_YELLOW' }
> = {
  cyan: {
    background: '#00c2ff',
    color: '#111111',
    iconColor: 'COMIC_INK',
  },
  purple: {
    background: '#7b4dff',
    color: '#ffe45e',
    iconColor: 'COMIC_YELLOW',
  },
  red: {
    background: '#ff3b30',
    color: '#ffe45e',
    iconColor: 'COMIC_YELLOW',
  },
  yellow: {
    background: '#ffd43b',
    color: '#111111',
    iconColor: 'COMIC_INK',
  },
}

export const PROFILE_STICKERS: ProfileStickerItem[] = [
  {
    id: 'dev-tag',
    label: 'DEV',
    iconName: 'FaCode',
    tone: 'cyan',
    slot: 'top-left',
    rotation: -9,
    burstPoint: { x: 96, y: 92 },
  },
  {
    id: 'fullstack-badge',
    label: 'FULLSTACK',
    iconName: 'FaTerminal',
    tone: 'purple',
    slot: 'mid-right',
    rotation: 7,
    burstPoint: { x: 280, y: 210 },
  },
  {
    id: 'build-bolt',
    label: 'BUILD!',
    iconName: 'FaBolt',
    tone: 'red',
    slot: 'bottom-right',
    rotation: -7,
    burstPoint: { x: 268, y: 340 },
  },
]

export const SPIDER_SENSE_BURST_POINT = { x: 84, y: 185 }
