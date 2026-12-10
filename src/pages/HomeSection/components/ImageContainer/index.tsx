import { useTranslation } from 'react-i18next'

import SpiderCoffeeInset from 'assets/comic/spider-coffee-inset.jpg'
import SpiderCoffeeInsetSymbiote from 'assets/comic/spider-coffee-inset-symbiote.jpg'
import ProfilePhoto from 'assets/profile-suit.png'
import { ComicBurst } from 'components/ComicBurst'
import { useThemeContext } from 'contexts/ThemeContext'

import { DanglingSpiderOverlay } from './components/DanglingSpiderOverlay'
import { ProfileStickers } from './components/ProfileStickers'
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
  HeroFrameWrap,
  HeroPanelFrame,
  PanelHalftoneOverlay,
  PhotoViewport,
  TopBurstAnchor,
} from './styles'

export const ImageContainer = () => {
  const { t } = useTranslation()
  const { isDarkMode } = useThemeContext()
  const { bursts, spawnBurstAt, handlePanelClick } = useImageContainer()

  return (
    <ComicArtStage>
      <HeroFrameWrap>
        <ProfileStickers onStickerClick={spawnBurstAt} />

        <HeroPanelFrame onClick={handlePanelClick}>
          <PhotoViewport>
            <HeroArtImage
              src={ProfilePhoto}
              alt='Pedro Vidal - Software Engineer'
            />
            <PanelHalftoneOverlay />
            <DanglingSpiderOverlay />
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
          </PhotoViewport>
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
      </HeroFrameWrap>

      <ActionInsetFrame>
        <ActionCaption>{t('home.comic.actionCaption')}</ActionCaption>
        <ActionInsetImage
          src={isDarkMode ? SpiderCoffeeInsetSymbiote : SpiderCoffeeInset}
          alt={
            isDarkMode
              ? 'Symbiote Spider-Man holding a cup of coffee and giving a thumbs up'
              : 'Spider-Man holding a cup of coffee and giving a thumbs up'
          }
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
