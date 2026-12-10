import type { IconProps } from 'components/Icon/types'

export type StickerTone = 'cyan' | 'purple' | 'red' | 'yellow'

export type StickerSlot = 'top-left' | 'lower-right' | 'bottom-right'

export interface ProfileStickerItem {
  id: string
  label: string
  iconName: IconProps['name']
  tone: StickerTone
  slot: StickerSlot
  rotation: number
  burstPoint: {
    x: number
    y: number
  }
}

export interface ProfileStickersProps {
  onStickerClick: (x: number, y: number) => void
}
