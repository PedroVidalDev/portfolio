import type { CSSProperties } from 'react'

export type SpiderStickerVariant = 'hanging' | 'swing'

export interface SpiderStickerProps {
  variant: SpiderStickerVariant
  width?: number
  flip?: boolean
  className?: string
  style?: CSSProperties
}
