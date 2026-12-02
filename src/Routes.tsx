import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled, { css, keyframes } from 'styled-components'

import { ComicBurst } from 'components/ComicBurst'
import { HeaderSection, type HeaderSectionId } from 'components/HeaderSection'
import { Icon } from 'components/Icon'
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

const FLIP_DURATION_MS = 680

type FlipDirection = 'forward' | 'backward'

const flipOutForward = keyframes`
  0% {
    transform: rotateY(0deg) scale(1);
    box-shadow: 0 0 0 rgba(17, 17, 17, 0);
    filter: brightness(1);
    opacity: 1;
  }
  42% {
    transform: rotateY(-56deg) scale(0.99);
    box-shadow: 28px 0 54px rgba(17, 17, 17, 0.42);
    filter: brightness(0.9);
    opacity: 1;
  }
  82% {
    transform: rotateY(-102deg) scale(0.985);
    box-shadow: 14px 0 36px rgba(17, 17, 17, 0.3);
    filter: brightness(0.76);
    opacity: 0.85;
  }
  100% {
    transform: rotateY(-118deg) scale(0.98);
    box-shadow: 0 0 0 rgba(17, 17, 17, 0);
    filter: brightness(0.68);
    opacity: 0;
  }
`

const flipInBackward = keyframes`
  0% {
    transform: rotateY(-114deg) scale(0.98);
    box-shadow: 22px 0 42px rgba(17, 17, 17, 0.35);
    filter: brightness(0.74);
    opacity: 0.25;
  }
  35% {
    transform: rotateY(-64deg) scale(0.99);
    box-shadow: 30px 0 56px rgba(17, 17, 17, 0.44);
    filter: brightness(0.88);
    opacity: 1;
  }
  100% {
    transform: rotateY(0deg) scale(1);
    box-shadow: 0 0 0 rgba(17, 17, 17, 0);
    filter: brightness(1);
    opacity: 1;
  }
`

const burstFlash = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.45) rotate(-14deg);
  }
  26% {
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

  perspective: 2200px;
  perspective-origin: 50% 48%;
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
  width: 24px;
  z-index: 20;
  pointer-events: none;

  background: linear-gradient(
    90deg,
    rgba(17, 17, 17, 0.22) 0%,
    rgba(17, 17, 17, 0.08) 9px,
    transparent 24px
  );
`

const PageSheet = styled.div<{
  $role: 'base' | 'flipping-out' | 'flipping-in'
}>`
  position: absolute;
  inset: 0;

  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100%;
  overflow: hidden;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  transform-origin: left center;
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform, opacity;

  ${({ $role }) => {
    if ($role === 'flipping-out') {
      return css`
        z-index: 12;
        pointer-events: none;
        border-right: 5px solid #111111;
        animation: ${flipOutForward} ${FLIP_DURATION_MS}ms
          cubic-bezier(0.32, 0.08, 0.2, 1) forwards;

        @media (prefers-reduced-motion: reduce) {
          animation-duration: 180ms;
        }
      `
    }

    if ($role === 'flipping-in') {
      return css`
        z-index: 14;
        pointer-events: none;
        border-right: 5px solid #111111;
        animation: ${flipInBackward} ${FLIP_DURATION_MS}ms
          cubic-bezier(0.22, 0.8, 0.26, 1) forwards;

        @media (prefers-reduced-motion: reduce) {
          animation-duration: 180ms;
        }
      `
    }

    return css`
      z-index: 5;
    `
  }}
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
            <PageSheet key={`under-${previousSection}-${flipId}`} $role='base'>
              {renderPageContent(previousSection, false)}
            </PageSheet>
            <PageSheet
              key={`in-${currentSection}-${flipId}`}
              $role='flipping-in'
            >
              {renderPageContent(currentSection, false)}
            </PageSheet>
          </>
        ) : (
          <>
            <PageSheet key={`active-${currentSection}`} $role='base'>
              {renderPageContent(currentSection, true)}
            </PageSheet>

            {isFlippingForward && previousSection && (
              <PageSheet
                key={`out-${previousSection}-${flipId}`}
                $role='flipping-out'
              >
                {renderPageContent(previousSection, false)}
              </PageSheet>
            )}
          </>
        )}

        {flipDirection && (
          <FlipBurstOverlay key={`burst-${flipId}`}>
            <ComicBurst
              text={flipDirection === 'forward' ? 'FLIP!' : 'WHOOSH!'}
              variant={flipDirection === 'forward' ? 'yellow' : 'cyan'}
              rotation={flipDirection === 'forward' ? 8 : -10}
              size='sm'
            />
          </FlipBurstOverlay>
        )}
      </BookStage>
    </PortfolioShell>
  )
}
