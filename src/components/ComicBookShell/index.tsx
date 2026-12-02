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
import { useComicBookNavigation } from './hooks/useComicBookNavigation'
import {
  BasePageSheet,
  BookStage,
  CornerPeelButton,
  FlipBurstOverlay,
  FlipHint,
  PageBody,
  PageCenterMeta,
  PageDotsRow,
  PageNumberButton,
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
  const {
    currentSection,
    previousSection,
    flipDirection,
    flipId,
    nextSection,
    activeBodyRef,
    navigateToSection,
    handleFlipComplete,
  } = useComicBookNavigation()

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

  const isFlipping = flipDirection !== null && previousSection !== null

  return (
    <PortfolioShell>
      <HeaderSection
        currentSection={currentSection}
        onNavigate={(sectionId) => navigateToSection(sectionId)}
      />

      <BookStage>
        <SpineShadow />

        {isFlipping ? (
          <ComicPageFlip
            key={`fold-${flipId}`}
            direction={flipDirection}
            durationMs={FLIP_DURATION_MS}
            topPage={renderPageContent(
              flipDirection === 'forward' ? previousSection : currentSection,
              false,
            )}
            bottomPage={renderPageContent(
              flipDirection === 'forward' ? currentSection : previousSection,
              false,
            )}
            onComplete={handleFlipComplete}
          />
        ) : (
          <>
            <BasePageSheet key={`active-${currentSection}`}>
              {renderPageContent(currentSection, true)}
            </BasePageSheet>

            {nextSection && (
              <CornerPeelButton
                type='button'
                aria-label={t('comicNav.nextPage')}
                title={t('comicNav.nextPage')}
                onClick={() => navigateToSection(nextSection, 'forward')}
              />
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
