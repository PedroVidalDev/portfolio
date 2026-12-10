import SpiderPeekingImg from 'assets/comic/spider-peeking.png'
import SpiderPeekingSymbioteImg from 'assets/comic/spider-peeking-symbiote.png'
import { Icon } from 'components/Icon'
import { useThemeContext } from 'contexts/ThemeContext'

import { SpiderEmblemArt } from './components/SpiderEmblemArt'
import { SpiderSenseArt } from './components/SpiderSenseArt'
import {
  PROFILE_STICKERS,
  SPIDER_ART_BURST_POINTS,
  STICKER_TONE_CONFIG,
} from './consts'
import {
  DieCutStickerButton,
  SpiderEmblemButton,
  SpiderPeekingButton,
  SpiderSenseButton,
} from './styles'
import type { ProfileStickersProps } from './types'

export const ProfileStickers = ({ onStickerClick }: ProfileStickersProps) => {
  const { isDarkMode } = useThemeContext()

  return (
    <>
      <SpiderPeekingButton
        type='button'
        aria-label='Spider-Man peeking comic sticker'
        onClick={() =>
          onStickerClick(
            SPIDER_ART_BURST_POINTS.peeking.x,
            SPIDER_ART_BURST_POINTS.peeking.y,
          )
        }
      >
        <img
          src={isDarkMode ? SpiderPeekingSymbioteImg : SpiderPeekingImg}
          alt=''
          aria-hidden='true'
        />
      </SpiderPeekingButton>

      <SpiderSenseButton
        type='button'
        aria-label='Spider-sense comic sticker'
        onClick={() =>
          onStickerClick(
            SPIDER_ART_BURST_POINTS.sense.x,
            SPIDER_ART_BURST_POINTS.sense.y,
          )
        }
      >
        <SpiderSenseArt />
      </SpiderSenseButton>

      <SpiderEmblemButton
        type='button'
        aria-label='Spider emblem comic sticker'
        onClick={() =>
          onStickerClick(
            SPIDER_ART_BURST_POINTS.emblem.x,
            SPIDER_ART_BURST_POINTS.emblem.y,
          )
        }
      >
        <SpiderEmblemArt />
      </SpiderEmblemButton>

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
