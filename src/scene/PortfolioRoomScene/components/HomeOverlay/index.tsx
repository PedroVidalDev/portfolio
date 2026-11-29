import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import File from 'assets/docs/Pedro Vidal.pdf'
import { Button } from 'components/Button'
import { GitOverview } from 'pages/HomeSection/components/GitOverview'

import {
  ActionsRow,
  HeroText,
  HeroTitle,
  OverlayWrapper,
  RolePill,
} from './styles'
import type { HomeOverlayProps } from './types'

export const HomeOverlay = memo(({ overlayRef }: HomeOverlayProps) => {
  const { t } = useTranslation()

  return (
    <OverlayWrapper ref={overlayRef} className='embedded-scrollable'>
      <RolePill>{t('home.currentJob')}</RolePill>

      <HeroTitle>
        <span>{t('home.welcomeTitle.part1')}</span>
        {t('home.welcomeTitle.part2')}
        <br />
        {t('home.welcomeTitle.part3')}
      </HeroTitle>

      <HeroText>{t('home.welcomeText')}</HeroText>

      <ActionsRow>
        <Button
          icon='FaFile'
          label='Download CV'
          type='primary'
          color='PRIMARY'
          onClick={() => window.open(File, '_blank')}
        />
      </ActionsRow>

      <GitOverview />
    </OverlayWrapper>
  )
})
