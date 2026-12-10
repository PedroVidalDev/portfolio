import { Icon } from 'components/Icon'

import {
  PROFILE_STICKERS,
  SPIDER_SENSE_BURST_POINT,
  STICKER_TONE_CONFIG,
} from './consts'
import {
  ComicTapeStrip,
  DieCutStickerButton,
  SpiderSenseSticker,
} from './styles'
import type { ProfileStickersProps } from './types'

export const ProfileStickers = ({ onStickerClick }: ProfileStickersProps) => {
  return (
    <>
      <ComicTapeStrip aria-hidden='true' />

      <SpiderSenseSticker
        type='button'
        aria-label='Spider-sense comic sticker'
        onClick={() =>
          onStickerClick(SPIDER_SENSE_BURST_POINT.x, SPIDER_SENSE_BURST_POINT.y)
        }
      >
        <svg viewBox='0 0 64 64' aria-hidden='true'>
          <path
            d='M12 18 L24 10 L21 24 L36 16 L32 29'
            fill='none'
            stroke='#ffffff'
            strokeWidth='11'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M8 38 L22 33 L18 46 L34 40 L29 53'
            fill='none'
            stroke='#ffffff'
            strokeWidth='11'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M12 18 L24 10 L21 24 L36 16 L32 29'
            fill='none'
            stroke='#111111'
            strokeWidth='7.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M12 18 L24 10 L21 24 L36 16 L32 29'
            fill='none'
            stroke='#ffd43b'
            strokeWidth='3.8'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M8 38 L22 33 L18 46 L34 40 L29 53'
            fill='none'
            stroke='#111111'
            strokeWidth='7.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M8 38 L22 33 L18 46 L34 40 L29 53'
            fill='none'
            stroke='#ff3b30'
            strokeWidth='3.8'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </SpiderSenseSticker>

      {PROFILE_STICKERS.map((sticker) => (
        <DieCutStickerButton
          key={sticker.id}
          type='button'
          $tone={sticker.tone}
          $slot={sticker.slot}
          $rotation={sticker.rotation}
          onClick={() =>
            onStickerClick(sticker.burstPoint.x, sticker.burstPoint.y)
          }
        >
          <Icon
            name={sticker.iconName}
            size={15}
            color={STICKER_TONE_CONFIG[sticker.tone].iconColor}
          />
          <span>{sticker.label}</span>
        </DieCutStickerButton>
      ))}
    </>
  )
}
