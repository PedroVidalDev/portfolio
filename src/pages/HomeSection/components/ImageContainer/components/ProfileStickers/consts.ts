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
    id: 'web-dev-tag',
    label: 'WEB-DEV',
    iconName: 'FaCode',
    tone: 'cyan',
    slot: 'mid-left',
    rotation: -8,
    burstPoint: { x: 96, y: 215 },
  },
  {
    id: 'fullstack-badge',
    label: 'FULLSTACK',
    iconName: 'FaTerminal',
    tone: 'purple',
    slot: 'lower-right',
    rotation: 6,
    burstPoint: { x: 280, y: 255 },
  },
  {
    id: 'thwip-spider',
    label: 'THWIP!',
    iconName: 'FaSpider',
    tone: 'red',
    slot: 'bottom-right',
    rotation: -6,
    burstPoint: { x: 268, y: 340 },
  },
]

export const SPIDER_ART_BURST_POINTS = {
  mask: { x: 86, y: 76 },
  sense: { x: 84, y: 158 },
  emblem: { x: 274, y: 162 },
}
