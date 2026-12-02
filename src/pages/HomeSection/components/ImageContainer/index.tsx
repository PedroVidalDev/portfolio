import { useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'

import HeroDevPanel from 'assets/comic/hero-dev-panel.png'
import HeroActionInset from 'assets/comic/hero-action-inset.png'

import { ComicBurst, type ComicBurstVariant } from 'components/ComicBurst'
import {
  ActionCaption,
  ActionInsetFrame,
  ActionInsetImage,
  BottomBurstAnchor,
  ClickBurstPop,
  ClickHintTag,
  ComicArtStage,
  HeroArtImage,
  HeroPanelFrame,
  PanelHalftoneOverlay,
  TopBurstAnchor,
} from './styles'

interface FloatingBurst {
  id: number
  x: number
  y: number
  text: string
  variant: ComicBurstVariant
  rotation: number
}

const SOUND_FX_POOL: Array<{ text: string; variant: ComicBurstVariant }> = [
  { text: 'THWIP!', variant: 'red' },
  { text: 'POW!', variant: 'yellow' },
  { text: 'CODE!', variant: 'purple' },
  { text: 'ZAP!', variant: 'cyan' },
  { text: 'SHIP IT!', variant: 'yellow' },
  { text: 'BAM!', variant: 'red' },
]

export const ImageContainer = () => {
  const { t } = useTranslation()
  const [bursts, setBursts] = useState<FloatingBurst[]>([])
  const [fxIndex, setFxIndex] = useState(0)

  const spawnBurstAt = (x: number, y: number) => {
    const chosen = SOUND_FX_POOL[fxIndex % SOUND_FX_POOL.length]
    const id = Date.now() + Math.random()
    const rotation = (fxIndex % 2 === 0 ? -1 : 1) * (8 + (fxIndex % 3) * 4)

    setFxIndex((prev) => prev + 1)
    setBursts((prev) => [
      ...prev.slice(-4),
      {
        id,
        x,
        y,
        text: chosen.text,
        variant: chosen.variant,
        rotation,
      },
    ])

    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id))
    }, 950)
  }

  const handlePanelClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    spawnBurstAt(x, y)
  }

  return (
    <ComicArtStage>
      <HeroPanelFrame onClick={handlePanelClick}>
        <HeroArtImage
          src={HeroDevPanel}
          alt='Pedro Vidal - Software Engineer Comic Illustration'
        />
        <PanelHalftoneOverlay />
        <ClickHintTag>{t('home.comic.panelNote')}</ClickHintTag>

        {bursts.map((burst) => (
          <ClickBurstPop
            key={burst.id}
            style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
          >
            <ComicBurst
              text={burst.text}
              variant={burst.variant}
              rotation={burst.rotation}
              size='sm'
            />
          </ClickBurstPop>
        ))}
      </HeroPanelFrame>

      <TopBurstAnchor>
        <ComicBurst
          text='CODE!'
          variant='yellow'
          rotation={10}
          size='lg'
          onClick={() => spawnBurstAt(180, 140)}
        />
      </TopBurstAnchor>

      <ActionInsetFrame>
        <ActionCaption>{t('home.comic.actionCaption')}</ActionCaption>
        <ActionInsetImage
          src={HeroActionInset}
          alt='Typing fast with comic sparks and coffee'
        />
        <BottomBurstAnchor>
          <ComicBurst
            text='ZAP!'
            variant='cyan'
            rotation={-12}
            size='sm'
            onClick={() => spawnBurstAt(120, 260)}
          />
        </BottomBurstAnchor>
      </ActionInsetFrame>
    </ComicArtStage>
  )
}
