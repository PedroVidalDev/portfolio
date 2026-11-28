import { memo, type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import File from 'assets/docs/Pedro Vidal.pdf'
import { Button } from 'components/Button'
import { GitOverview } from 'pages/HomeSection/components/GitOverview'

const OverlayWrapper = styled.section`
  position: fixed;
  left: 6%;
  bottom: 7%;
  z-index: 30;
  max-width: 470px;
  padding: 24px 26px;
  border-radius: 20px;
  background: linear-gradient(
    145deg,
    rgba(11, 8, 26, 0.84) 0%,
    rgba(17, 11, 38, 0.72) 100%
  );
  border: 1px solid rgba(183, 140, 255, 0.28);
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 50px rgba(4, 3, 13, 0.6);
  display: flex;
  flex-direction: column;
  gap: 14px;
  will-change: opacity, transform;

  @media (max-width: 900px) {
    left: 16px;
    right: 16px;
    bottom: 72px;
    max-width: none;
    padding: 18px;
  }
`

const RolePill = styled.span`
  width: fit-content;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.LIGHTER_PRIMARY};
  background: rgba(123, 77, 255, 0.22);
  border: 1px solid rgba(183, 140, 255, 0.35);
`

const HeroTitle = styled.h1`
  font-size: clamp(26px, 3vw, 38px);
  line-height: 1.12;
  font-weight: 700;
  color: ${({ theme }) => theme.COLORS.GRAY_0};

  span {
    color: ${({ theme }) => theme.COLORS.PRIMARY};
  }
`

const HeroText = styled.p`
  font-size: 13.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.COLORS.GRAY_300};
`

const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`

interface HomeOverlayProps {
  overlayRef: RefObject<HTMLElement | null>
}

export const HomeOverlay = memo(({ overlayRef }: HomeOverlayProps) => {
  const { t } = useTranslation()

  return (
    <OverlayWrapper ref={overlayRef}>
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
