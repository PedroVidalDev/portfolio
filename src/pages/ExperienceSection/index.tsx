import { useTranslation } from 'react-i18next'

import File from 'assets/docs/Pedro Vidal.pdf'
import { ComicBurst } from 'components/ComicBurst'
import { FloatingSpiderWeb } from 'components/FloatingSpiderWeb'
import { Icon } from 'components/Icon'
import { SpiderWebDecor } from 'components/SpiderWebDecor'

import { RightSection } from './components/RightSection'
import {
  EXPERIENCE_RESUME_LABEL,
  EXPERIENCE_SECTION_INTRO,
  EXPERIENCE_SECTIONS,
  EXPERIENCE_TAB_TONES,
} from './consts'
import { useExperienceSection } from './hooks/useExperienceSection'
import {
  ExperienceActions,
  ExperienceBurstAnchor,
  ExperienceChapterTag,
  ExperienceComicTitle,
  ExperienceContainer,
  ExperienceContentHeader,
  ExperienceContentPanel,
  ExperienceHero,
  ExperienceHeroCopy,
  ExperienceIntroBubble,
  ExperienceMastheadLeft,
  ExperienceMastheadStrip,
  ExperienceNavigationArrow,
  ExperienceNavigationCard,
  ExperienceNavigationContent,
  ExperienceNavigationDescription,
  ExperienceNavigationGrid,
  ExperienceNavigationIcon,
  ExperienceNavigationIndex,
  ExperienceNavigationMeta,
  ExperienceNavigationTitle,
  ExperienceNavigationTop,
  ExperiencePageBadge,
  ExperiencePageSheet,
  ExperiencePanelDescription,
  ExperiencePanelEyebrow,
  ExperiencePanelTitle,
  ExperienceResumeButton,
  ExperienceScrollBody,
  ExperienceSpiderAccent,
  ExperienceStamp,
} from './styles'

export const ExperienceSection = () => {
  const { t } = useTranslation()
  const {
    lang,
    selectedExperienceItem,
    currentSection,
    currentBurstWord,
    contentPanelRef,
    handleSelectSection,
    handleCycleBurstWord,
  } = useExperienceSection()

  return (
    <ExperienceContainer id='experience'>
      <SpiderWebDecor corner='top-left' size={135} opacity={0.2} />
      <SpiderWebDecor corner='top-right' size={145} opacity={0.24} />
      <SpiderWebDecor corner='bottom-left' size={135} opacity={0.2} />
      <SpiderWebDecor corner='bottom-right' size={130} opacity={0.18} />
      <FloatingSpiderWeb
        size={150}
        opacity={0.12}
        top='32%'
        left='2%'
        rotate={16}
      />
      <FloatingSpiderWeb
        size={140}
        opacity={0.12}
        bottom='24%'
        right='2%'
        rotate={-14}
      />
      <ExperienceSpiderAccent variant='swing' width={118} />

      <ExperiencePageSheet>
        <ExperienceMastheadStrip>
          <ExperienceMastheadLeft>
            <ExperiencePageBadge>
              {t('experience.comic.pageBadge')}
            </ExperiencePageBadge>
            <ExperienceChapterTag>
              {t('experience.comic.chapterTag')}
            </ExperienceChapterTag>
          </ExperienceMastheadLeft>

          <ExperienceStamp>
            <span>{t('experience.comic.stampTop')}</span>
            <strong>{t('experience.comic.stampBottom')}</strong>
          </ExperienceStamp>
        </ExperienceMastheadStrip>

        <ExperienceHero>
          <ExperienceHeroCopy>
            <ExperienceComicTitle>
              <span>{t('experience.experienceTitle.part1')}</span>{' '}
              {t('experience.experienceTitle.part2')}!
            </ExperienceComicTitle>
            <ExperienceIntroBubble>
              {EXPERIENCE_SECTION_INTRO[lang]}
            </ExperienceIntroBubble>
          </ExperienceHeroCopy>

          <ExperienceActions>
            <ExperienceResumeButton
              type='button'
              onClick={() => window.open(File, '_blank')}
            >
              <Icon name='FaFile' color='GRAY_0' size={18} />
              <span>{EXPERIENCE_RESUME_LABEL[lang]}</span>
            </ExperienceResumeButton>

            <ExperienceBurstAnchor>
              <ComicBurst
                text={currentBurstWord}
                variant='yellow'
                rotation={9}
                size='md'
                onClick={handleCycleBurstWord}
              />
            </ExperienceBurstAnchor>
          </ExperienceActions>
        </ExperienceHero>

        <ExperienceNavigationGrid>
          {EXPERIENCE_SECTIONS.map((section, index) => {
            const isSelected = selectedExperienceItem === section.value
            const tone =
              EXPERIENCE_TAB_TONES[index % EXPERIENCE_TAB_TONES.length]

            return (
              <ExperienceNavigationCard
                key={section.value}
                type='button'
                $selected={isSelected}
                $tone={tone}
                onClick={() => handleSelectSection(section.value)}
              >
                <ExperienceNavigationTop>
                  <ExperienceNavigationMeta>
                    <ExperienceNavigationIndex $selected={isSelected}>
                      {String(index + 1).padStart(2, '0')}
                    </ExperienceNavigationIndex>
                    <ExperienceNavigationIcon $selected={isSelected}>
                      <Icon
                        name={section.icon}
                        size={20}
                        color={isSelected ? 'COMIC_BADGE_TEXT' : 'COMIC_INK'}
                      />
                    </ExperienceNavigationIcon>
                  </ExperienceNavigationMeta>

                  <ExperienceNavigationArrow $selected={isSelected}>
                    <Icon name='FaArrowRight' size={14} color='COMIC_INK' />
                  </ExperienceNavigationArrow>
                </ExperienceNavigationTop>

                <ExperienceNavigationContent>
                  <ExperienceNavigationTitle
                    $selected={isSelected}
                    $tone={tone}
                  >
                    {section.title[lang]}
                  </ExperienceNavigationTitle>
                  <ExperienceNavigationDescription
                    $selected={isSelected}
                    $tone={tone}
                  >
                    {section.description[lang]}
                  </ExperienceNavigationDescription>
                </ExperienceNavigationContent>
              </ExperienceNavigationCard>
            )
          })}
        </ExperienceNavigationGrid>

        <ExperienceContentPanel ref={contentPanelRef}>
          <ExperienceContentHeader>
            <div>
              <ExperiencePanelEyebrow>
                {currentSection.panelLabel[lang]}
              </ExperiencePanelEyebrow>
              <ExperiencePanelTitle>
                {currentSection.title[lang]}
              </ExperiencePanelTitle>
            </div>
            <ExperiencePanelDescription>
              {currentSection.panelDescription[lang]}
            </ExperiencePanelDescription>
          </ExperienceContentHeader>

          <ExperienceScrollBody>
            <RightSection selectedExperienceItem={selectedExperienceItem} />
          </ExperienceScrollBody>
        </ExperienceContentPanel>
      </ExperiencePageSheet>
    </ExperienceContainer>
  )
}
