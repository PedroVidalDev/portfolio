import { useTranslation } from 'react-i18next'

import HeroActionInset from 'assets/comic/hero-action-inset.png'
import HeroDevPanel from 'assets/comic/hero-dev-panel.png'
import { ComicBurst } from 'components/ComicBurst'

import { useImageContainer } from './hooks/useImageContainer'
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

export const ImageContainer = () => {
  const { t } = useTranslation()
  const { bursts, spawnBurstAt, handlePanelClick } = useImageContainer()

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
