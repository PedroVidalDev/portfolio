import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled, { css, keyframes } from 'styled-components'

import { ComicBurst } from 'components/ComicBurst'
import { HeaderSection, type HeaderSectionId } from 'components/HeaderSection'
import { Icon } from 'components/Icon'
import { SpiderWebDecor } from 'components/SpiderWebDecor'
import { ContactSection } from 'pages/ContactSection'
import { ExperienceSection } from 'pages/ExperienceSection'
import { HomeSection } from 'pages/HomeSection'
import { ProjectsSection } from 'pages/ProjectsSection'

const PAGE_ORDER: HeaderSectionId[] = [
  'home',
  'experience',
  'projects',
  'contact',
]

const PAGE_LABEL_KEYS: Record<HeaderSectionId, string> = {
  home: 'header.option1',
  experience: 'header.option2',
  projects: 'header.option4',
  contact: 'header.option5',
}

const FLIP_DURATION_MS = 860

type FlipDirection = 'forward' | 'backward'

const foldForward = keyframes`
  0% {
    transform: rotateY(0deg) skewY(0deg) translateZ(0px);
  }
  24% {
    transform: rotateY(-34deg) skewY(-2.4deg) translateZ(18px);
  }
  50% {
    transform: rotateY(-92deg) skewY(-3.4deg) translateZ(26px);
  }
  78% {
    transform: rotateY(-148deg) skewY(-1.8deg) translateZ(12px);
  }
  100% {
    transform: rotateY(-180deg) skewY(0deg) translateZ(0px);
  }
`

const foldBackward = keyframes`
  0% {
    transform: rotateY(-180deg) skewY(0deg) translateZ(0px);
  }
  22% {
    transform: rotateY(-146deg) skewY(1.8deg) translateZ(12px);
  }
  50% {
    transform: rotateY(-88deg) skewY(3.4deg) translateZ(26px);
  }
  78% {
    transform: rotateY(-30deg) skewY(2.1deg) translateZ(14px);
  }
  100% {
    transform: rotateY(0deg) skewY(0deg) translateZ(0px);
  }
`

const frontCreaseForward = keyframes`
  0% {
    opacity: 0;
    background-position: 100% 0%;
  }
  25% {
    opacity: 0.78;
    background-position: 60% 0%;
  }
  50% {
    opacity: 1;
    background-position: 25% 0%;
  }
  100% {
    opacity: 0.9;
    background-position: 0% 0%;
  }
`

const frontCreaseBackward = keyframes`
  0% {
    opacity: 0.95;
    background-position: 0% 0%;
  }
  50% {
    opacity: 0.85;
    background-position: 45% 0%;
  }
  100% {
    opacity: 0;
    background-position: 100% 0%;
  }
`

const underShadowForward = keyframes`
  0% {
    opacity: 0.72;
    transform: translateX(0%);
  }
  48% {
    opacity: 0.56;
    transform: translateX(-18%);
  }
  100% {
    opacity: 0;
    transform: translateX(-65%);
  }
`

const underShadowBackward = keyframes`
  0% {
    opacity: 0;
    transform: translateX(-55%);
  }
  45% {
    opacity: 0.55;
    transform: translateX(-12%);
  }
  100% {
    opacity: 0;
    transform: translateX(15%);
  }
`

const burstFlash = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.45) rotate(-14deg);
  }
  24% {
    opacity: 1;
    transform: scale(1.12) rotate(6deg);
  }
  72% {
    opacity: 1;
    transform: scale(1) rotate(2deg);
  }
  100% {
    opacity: 0;
    transform: scale(0.82) rotate(10deg);
  }
`

const PortfolioShell = styled.main`
  position: relative;
  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100vh;
  height: 100dvh;

  overflow: hidden;
  background: #171422;
`

const BookStage = styled.div`
  position: relative;
  flex: 1;
  width: 100%;
  margin-top: 64px;
  height: calc(100dvh - 64px);

  perspective: 1650px;
  perspective-origin: 48% 50%;
  overflow: hidden;

  background-color: #1c1829;
  background-image: radial-gradient(
    rgba(255, 212, 59, 0.08) 1px,
    transparent 1px
  );
  background-size: 16px 16px;
`

const SpineShadow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 28px;
  z-index: 25;
  pointer-events: none;

  background: linear-gradient(
    90deg,
    rgba(17, 17, 17, 0.28) 0%,
    rgba(17, 17, 17, 0.1) 11px,
    transparent 28px
  );
`

const BasePageSheet = styled.div`
  position: absolute;
  inset: 0;
  z-index: 5;

  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100%;
  overflow: hidden;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
`

const UnderPageShadow = styled.div<{ $direction: FlipDirection }>`
  position: absolute;
  inset: 0;
  z-index: 9;
  pointer-events: none;

  background: linear-gradient(
    90deg,
    rgba(17, 17, 17, 0.52) 0%,
    rgba(17, 17, 17, 0.24) 36%,
    rgba(17, 17, 17, 0.05) 68%,
    transparent 100%
  );

  animation: ${({ $direction }) =>
      $direction === 'forward' ? underShadowForward : underShadowBackward}
    ${FLIP_DURATION_MS}ms cubic-bezier(0.38, 0.06, 0.22, 1) forwards;
`

const FlipLeaf3D = styled.div<{ $direction: FlipDirection }>`
  position: absolute;
  inset: 0;
  z-index: 15;
  pointer-events: none;

  transform-origin: 0% 50%;
  transform-style: preserve-3d;
  will-change: transform;

  animation: ${({ $direction }) =>
      $direction === 'forward' ? foldForward : foldBackward}
    ${FLIP_DURATION_MS}ms cubic-bezier(0.38, 0.06, 0.22, 1) forwards;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 200ms;
  }
`

const LeafFace = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
`

const LeafFront = styled(LeafFace)`
  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border-right: 5px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 14px 0 36px rgba(17, 17, 17, 0.34);
`

const FrontFoldLighting = styled.div<{ $direction: FlipDirection }>`
  position: absolute;
  inset: 0;
  z-index: 20;
  pointer-events: none;

  background: linear-gradient(
    90deg,
    rgba(17, 17, 17, 0.28) 0%,
    rgba(17, 17, 17, 0.05) 14%,
    rgba(255, 255, 255, 0.36) 44%,
    rgba(17, 17, 17, 0.14) 72%,
    rgba(17, 17, 17, 0.36) 100%
  );
  background-size: 200% 100%;

  animation: ${({ $direction }) =>
      $direction === 'forward' ? frontCreaseForward : frontCreaseBackward}
    ${FLIP_DURATION_MS}ms ease-in-out forwards;
`

const LeafBack = styled(LeafFace)`
  transform: rotateY(180deg);
  align-items: center;
  justify-content: center;

  background-color: #f4ead2;
  background-image:
    radial-gradient(rgba(17, 17, 17, 0.1) 1.25px, transparent 1.25px),
    linear-gradient(
      90deg,
      rgba(17, 17, 17, 0.24) 0%,
      rgba(255, 255, 255, 0.26) 28%,
      rgba(17, 17, 17, 0.06) 66%,
      rgba(17, 17, 17, 0.28) 100%
    );
  background-size:
    12px 12px,
    100% 100%;

  border-left: 5px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: -14px 0 36px rgba(17, 17, 17, 0.32);
`

const LeafBackWatermark = styled.div`
  padding: 14px 28px;
  border: 5px solid rgba(17, 17, 17, 0.22);
  transform: rotate(-8deg);

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(36px, 5vw, 72px);
  letter-spacing: 0.1em;
  color: rgba(17, 17, 17, 0.18);
  text-transform: uppercase;
`

const PageBody = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior-y: contain;
`

const PageTurnBar = styled.nav`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  width: 100%;
  padding: 10px clamp(16px, 5vw, 64px);

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER_ALT};
  background-image: radial-gradient(
    rgba(17, 17, 17, 0.08) 1px,
    transparent 1px
  );
  background-size: 10px 10px;
  border-top: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};

  @media (max-width: 720px) {
    padding: 8px 12px;
    gap: 8px;
  }
`

const TurnButton = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 8px 16px;

  ${({ theme, $primary }) => css`
    background: ${$primary
      ? theme.COLORS.COMIC_YELLOW
      : theme.COLORS.COMIC_PANEL};
    color: ${theme.COLORS.COMIC_INK};

    font-family: ${theme.FONTS.COMIC_DISPLAY};
    font-size: 18px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 1;

    border: 3px solid ${theme.COLORS.COMIC_INK};
    box-shadow: 3px 3px 0 ${theme.COLORS.COMIC_INK};
    cursor: pointer;

    &:hover:not(:disabled) {
      background: ${$primary
        ? theme.COLORS.COMIC_RED
        : theme.COLORS.COMIC_CYAN};
      color: ${$primary ? theme.COLORS.GRAY_0 : theme.COLORS.COMIC_INK};
      transform: translate(-2px, -2px);
      box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_INK};

      svg {
        color: ${$primary
          ? theme.COLORS.GRAY_0
          : theme.COLORS.COMIC_INK} !important;
      }
    }

    &:active:not(:disabled) {
      transform: translate(1px, 1px);
      box-shadow: 1px 1px 0 ${theme.COLORS.COMIC_INK};
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
      box-shadow: 2px 2px 0 ${theme.COLORS.COMIC_INK};
    }

    @media (max-width: 640px) {
      padding: 7px 10px;
      font-size: 15px;
    }
  `}

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;
`

const PageCenterMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 900px) {
    gap: 8px;
  }
`

const PageDotsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`

const PageNumberButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 30px;
  height: 28px;
  padding: 0 6px;

  ${({ theme, $active }) => css`
    background: ${$active
      ? theme.COLORS.COMIC_PURPLE
      : theme.COLORS.COMIC_PANEL};
    color: ${$active ? theme.COLORS.COMIC_YELLOW : theme.COLORS.COMIC_INK};

    font-family: ${theme.FONTS.COMIC_DISPLAY};
    font-size: 15px;
    letter-spacing: 0.06em;

    border: 2.5px solid ${theme.COLORS.COMIC_INK};
    box-shadow: ${$active
      ? `3px 3px 0 ${theme.COLORS.COMIC_INK}`
      : `2px 2px 0 ${theme.COLORS.COMIC_INK}`};
    transform: ${$active ? 'translate(-1px, -1px) rotate(-3deg)' : 'none'};
    cursor: pointer;

    &:hover {
      background: ${theme.COLORS.COMIC_YELLOW};
      color: ${theme.COLORS.COMIC_INK};
    }
  `}

  transition:
    transform 0.12s ease,
    background-color 0.12s ease;
`

const FlipHint = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  opacity: 0.8;

  @media (max-width: 1024px) {
    display: none;
  }
`

const FlipBurstOverlay = styled.div`
  position: absolute;
  top: 20px;
  right: clamp(20px, 5vw, 64px);
  z-index: 30;
  pointer-events: none;

  animation: ${burstFlash} ${FLIP_DURATION_MS}ms ease-out forwards;
`

const renderSection = (sectionId: HeaderSectionId) => {
  switch (sectionId) {
    case 'home':
      return <HomeSection />
    case 'experience':
      return <ExperienceSection />
    case 'projects':
      return <ProjectsSection />
    case 'contact':
      return <ContactSection />
  }
}

const getInitialSection = (): HeaderSectionId => {
  const hash = window.location.hash.replace('#', '') as HeaderSectionId
  return PAGE_ORDER.includes(hash) ? hash : 'home'
}

export const AppRoutes = () => {
  const { t } = useTranslation()

  const [currentSection, setCurrentSection] =
    useState<HeaderSectionId>(getInitialSection)
  const [previousSection, setPreviousSection] =
    useState<HeaderSectionId | null>(null)
  const [flipDirection, setFlipDirection] = useState<FlipDirection | null>(null)
  const [flipId, setFlipId] = useState(0)

  const flipTimerRef = useRef<number | null>(null)
  const activeBodyRef = useRef<HTMLDivElement | null>(null)

  const navigateToSection = useCallback(
    (targetSection: HeaderSectionId, forcedDirection?: FlipDirection) => {
      if (targetSection === currentSection) {
        activeBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const fromIndex = PAGE_ORDER.indexOf(currentSection)
      const toIndex = PAGE_ORDER.indexOf(targetSection)
      const direction: FlipDirection =
        forcedDirection ?? (toIndex > fromIndex ? 'forward' : 'backward')

      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current)
      }

      setPreviousSection(currentSection)
      setCurrentSection(targetSection)
      setFlipDirection(direction)
      setFlipId((prev) => prev + 1)
      window.history.replaceState(null, '', `#${targetSection}`)

      if (activeBodyRef.current) {
        activeBodyRef.current.scrollTop = 0
      }

      flipTimerRef.current = window.setTimeout(() => {
        setPreviousSection(null)
        setFlipDirection(null)
        flipTimerRef.current = null
      }, FLIP_DURATION_MS)
    },
    [currentSection],
  )

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (isEditable) {
        return
      }

      const currentIdx = PAGE_ORDER.indexOf(currentSection)

      if (event.key === 'ArrowRight' && currentIdx < PAGE_ORDER.length - 1) {
        navigateToSection(PAGE_ORDER[currentIdx + 1], 'forward')
      } else if (event.key === 'ArrowLeft' && currentIdx > 0) {
        navigateToSection(PAGE_ORDER[currentIdx - 1], 'backward')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSection, navigateToSection])

  const renderPageContent = (
    sectionId: HeaderSectionId,
    interactive: boolean,
  ) => {
    const pageIndex = PAGE_ORDER.indexOf(sectionId)
    const prevId = pageIndex > 0 ? PAGE_ORDER[pageIndex - 1] : null
    const nextId =
      pageIndex < PAGE_ORDER.length - 1 ? PAGE_ORDER[pageIndex + 1] : null

    return (
      <>
        <PageBody ref={interactive ? activeBodyRef : undefined}>
          {renderSection(sectionId)}
        </PageBody>

        <PageTurnBar aria-label='Comic page navigation'>
          <TurnButton
            type='button'
            disabled={!prevId}
            onClick={() => {
              if (interactive && prevId) {
                navigateToSection(prevId, 'backward')
              }
            }}
          >
            <Icon name='FaArrowLeft' color='COMIC_INK' size={14} />
            <span>
              {prevId ? t(PAGE_LABEL_KEYS[prevId]) : t('comicNav.prevPage')}
            </span>
          </TurnButton>

          <PageCenterMeta>
            <PageDotsRow>
              {PAGE_ORDER.map((id, idx) => (
                <PageNumberButton
                  key={id}
                  type='button'
                  $active={id === sectionId}
                  aria-label={`${t('comicNav.page')} ${idx + 1}`}
                  onClick={() => {
                    if (interactive) {
                      navigateToSection(id)
                    }
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </PageNumberButton>
              ))}
            </PageDotsRow>
            <FlipHint>
              © {new Date().getFullYear()} Pedro Vidal •{' '}
              {t('comicNav.flipHint')}
            </FlipHint>
          </PageCenterMeta>

          <TurnButton
            type='button'
            $primary
            onClick={() => {
              if (!interactive) {
                return
              }
              if (nextId) {
                navigateToSection(nextId, 'forward')
              } else {
                navigateToSection('home', 'backward')
              }
            }}
          >
            <span>
              {nextId ? t(PAGE_LABEL_KEYS[nextId]) : t('comicNav.backToCover')}
            </span>
            <Icon
              name={nextId ? 'FaArrowRight' : 'FaRotateLeft'}
              color='COMIC_INK'
              size={14}
            />
          </TurnButton>
        </PageTurnBar>
      </>
    )
  }

  const isFlippingForward =
    flipDirection === 'forward' && previousSection !== null
  const isFlippingBackward =
    flipDirection === 'backward' && previousSection !== null

  return (
    <PortfolioShell>
      <HeaderSection
        currentSection={currentSection}
        onNavigate={(sectionId) => navigateToSection(sectionId)}
      />

      <BookStage>
        <SpineShadow />

        {isFlippingBackward && previousSection ? (
          <>
            <BasePageSheet key={`under-${previousSection}-${flipId}`}>
              {renderPageContent(previousSection, false)}
            </BasePageSheet>
            <UnderPageShadow key={`shadow-${flipId}`} $direction='backward' />
            <FlipLeaf3D key={`leaf-${flipId}`} $direction='backward'>
              <LeafFront>
                {renderPageContent(currentSection, false)}
                <FrontFoldLighting $direction='backward' />
              </LeafFront>
              <LeafBack>
                <SpiderWebDecor corner='top-left' size={150} opacity={0.18} />
                <SpiderWebDecor
                  corner='bottom-right'
                  size={150}
                  opacity={0.18}
                />
                <LeafBackWatermark>PEDRO VIDAL #01</LeafBackWatermark>
              </LeafBack>
            </FlipLeaf3D>
          </>
        ) : (
          <>
            <BasePageSheet key={`active-${currentSection}`}>
              {renderPageContent(currentSection, true)}
            </BasePageSheet>

            {isFlippingForward && previousSection && (
              <>
                <UnderPageShadow
                  key={`shadow-${flipId}`}
                  $direction='forward'
                />
                <FlipLeaf3D key={`leaf-${flipId}`} $direction='forward'>
                  <LeafFront>
                    {renderPageContent(previousSection, false)}
                    <FrontFoldLighting $direction='forward' />
                  </LeafFront>
                  <LeafBack>
                    <SpiderWebDecor
                      corner='top-right'
                      size={150}
                      opacity={0.18}
                    />
                    <SpiderWebDecor
                      corner='bottom-left'
                      size={150}
                      opacity={0.18}
                    />
                    <LeafBackWatermark>PEDRO VIDAL #01</LeafBackWatermark>
                  </LeafBack>
                </FlipLeaf3D>
              </>
            )}
          </>
        )}

        {flipDirection && (
          <FlipBurstOverlay key={`burst-${flipId}`}>
            <ComicBurst
              text={flipDirection === 'forward' ? 'THWIP!' : 'WHOOSH!'}
              variant={flipDirection === 'forward' ? 'red' : 'cyan'}
              rotation={flipDirection === 'forward' ? 8 : -10}
              size='sm'
            />
          </FlipBurstOverlay>
        )}
      </BookStage>
    </PortfolioShell>
  )
}
