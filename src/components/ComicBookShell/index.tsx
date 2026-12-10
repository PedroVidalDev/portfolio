import { useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { ComicBurst } from 'components/ComicBurst'
import { ComicPageFlip } from 'components/ComicPageFlip'
import { HeaderSection, type HeaderSectionId } from 'components/HeaderSection'
import { Icon } from 'components/Icon'
import { ContactSection } from 'pages/ContactSection'
import { ExperienceSection } from 'pages/ExperienceSection'
import { HomeSection } from 'pages/HomeSection'
import { ProjectsSection } from 'pages/ProjectsSection'

import { FLIP_DURATION_MS, PAGE_LABEL_KEYS, PAGE_ORDER } from './consts'
import { getPageSlotRole } from './helpers'
import { useComicBookDrag } from './hooks/useComicBookDrag'
import { useComicBookNavigation } from './hooks/useComicBookNavigation'
import {
  BookStage,
  CornerPeelButton,
  FlipBurstOverlay,
  FlipHint,
  PageBody,
  PageCenterMeta,
  PageDotsRow,
  PageNumberButton,
  PageSheetSlot,
  PageTurnBar,
  PortfolioShell,
  SpineShadow,
  TurnButton,
} from './styles'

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

export const ComicBookShell = () => {
  const { t } = useTranslation()
  const stageRef = useRef<HTMLDivElement | null>(null)
  const pageSlotRefs = useRef<Record<HeaderSectionId, HTMLDivElement | null>>({
    home: null,
    experience: null,
    projects: null,
    contact: null,
  })

  const {
    currentSection,
    prevSection,
    nextSection,
    flipSession,
    burstState,
    isFlipping,
    pageBodyRefs,
    flipHandleRef,
    navigateToSection,
    startInteractiveDrag,
    settleInteractiveDrag,
    handleFlipComplete,
    clearBurst,
  } = useComicBookNavigation()

  const { isDragging, liveFrameRef, dragHandlers } = useComicBookDrag({
    stageRef,
    prevSection,
    nextSection,
    isFlipping,
    flipHandleRef,
    startInteractiveDrag,
    settleInteractiveDrag,
  })

  const topSection = flipSession
    ? flipSession.direction === 'forward'
      ? flipSession.fromSection
      : flipSession.toSection
    : null

  const bottomSection = flipSession
    ? flipSession.direction === 'forward'
      ? flipSession.toSection
      : flipSession.fromSection
    : null

  const getTopSlot = useCallback(
    () => (topSection ? pageSlotRefs.current[topSection] : null),
    [topSection],
  )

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
        <PageBody
          ref={(node) => {
            pageBodyRefs.current[sectionId] = node
          }}
        >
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
              color='COMIC_ON_LIGHT'
              size={14}
            />
          </TurnButton>
        </PageTurnBar>
      </>
    )
  }

  return (
    <PortfolioShell>
      <HeaderSection
        currentSection={currentSection}
        onNavigate={(sectionId) => navigateToSection(sectionId)}
      />

      <BookStage
        ref={stageRef}
        $canDrag={Boolean(prevSection || nextSection)}
        $isDragging={isDragging}
        {...dragHandlers}
      >
        <SpineShadow />

        {PAGE_ORDER.map((sectionId) => {
          const role = getPageSlotRole(
            sectionId,
            currentSection,
            topSection,
            bottomSection,
          )
          return (
            <PageSheetSlot
              key={sectionId}
              ref={(node) => {
                pageSlotRefs.current[sectionId] = node
              }}
              $role={role}
              aria-hidden={role === 'hidden'}
              inert={role !== 'active'}
            >
              {renderPageContent(sectionId, role === 'active')}
            </PageSheetSlot>
          )
        })}

        {flipSession && topSection && bottomSection ? (
          <ComicPageFlip
            key={`fold-${flipSession.id}`}
            direction={flipSession.direction}
            mode={flipSession.mode}
            initialFoldProgress={flipSession.initialFoldProgress}
            initialAnchorY={flipSession.initialAnchorY}
            liveFrameRef={liveFrameRef}
            handleRef={flipHandleRef}
            settle={flipSession.settle}
            durationMs={FLIP_DURATION_MS}
            getTopSlot={getTopSlot}
            onComplete={() => {
              liveFrameRef.current = null
              handleFlipComplete(flipSession.id)
            }}
          />
        ) : (
          nextSection && (
            <CornerPeelButton
              type='button'
              data-book-drag-handle='corner'
              aria-label={t('comicNav.nextPage')}
              title={t('comicNav.nextPage')}
              onClick={() => navigateToSection(nextSection, 'forward')}
            />
          )
        )}

        {burstState && (
          <FlipBurstOverlay
            key={`burst-${burstState.id}`}
            onAnimationEnd={() => clearBurst(burstState.id)}
          >
            <ComicBurst
              text={burstState.direction === 'forward' ? 'THWIP!' : 'WHOOSH!'}
              variant={burstState.direction === 'forward' ? 'red' : 'cyan'}
              rotation={burstState.direction === 'forward' ? 8 : -10}
              size='sm'
            />
          </FlipBurstOverlay>
        )}
      </BookStage>
    </PortfolioShell>
  )
}
