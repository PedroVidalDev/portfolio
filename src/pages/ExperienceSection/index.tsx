import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import File from 'assets/docs/Pedro Vidal.pdf'
import { ComicBurst } from 'components/ComicBurst'
import { Icon } from 'components/Icon'
import { FloatingSpiderWeb, SpiderWebDecor } from 'components/SpiderWebDecor'
import { useLanguageContext } from 'contexts/LanguageContext'

import { RightSection } from './components/RightSection'
import {
  EXPERIENCE_RESUME_LABEL,
  EXPERIENCE_SECTION_INTRO,
  EXPERIENCE_SECTIONS,
  type ExperienceSectionValue,
} from './consts'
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

const TAB_TONES = ['yellow', 'cyan', 'purple'] as const

export const ExperienceSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()

  const lang = currentLang as 'en' | 'pt'

  const [selectedExperienceItem, setSelectedExperienceItem] =
    useState<ExperienceSectionValue>('experience')
  const [burstWordIndex, setBurstWordIndex] = useState(0)
  const contentPanelRef = useRef<HTMLDivElement | null>(null)

  const handleSelectSection = (value: ExperienceSectionValue) => {
    setSelectedExperienceItem(value)

    if (window.matchMedia('(max-width: 1024px)').matches) {
      window.requestAnimationFrame(() => {
        contentPanelRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    }
  }

  const burstWords = ['LEVEL UP!', 'XP +999!', 'STACK!', 'PRO!']

  const currentSection =
    EXPERIENCE_SECTIONS.find(
      (section) => section.value === selectedExperienceItem,
    ) ?? EXPERIENCE_SECTIONS[0]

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
                text={burstWords[burstWordIndex % burstWords.length]}
                variant='yellow'
                rotation={9}
                size='md'
                onClick={() => setBurstWordIndex((prev) => prev + 1)}
              />
            </ExperienceBurstAnchor>
          </ExperienceActions>
        </ExperienceHero>

        <ExperienceNavigationGrid>
          {EXPERIENCE_SECTIONS.map((section, index) => {
            const isSelected = selectedExperienceItem === section.value
            const tone = TAB_TONES[index % TAB_TONES.length]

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
                        color={isSelected ? 'COMIC_YELLOW' : 'COMIC_INK'}
                      />
                    </ExperienceNavigationIcon>
                  </ExperienceNavigationMeta>

                  <ExperienceNavigationArrow $selected={isSelected}>
                    <Icon
                      name='FaArrowRight'
                      size={14}
                      color={isSelected ? 'COMIC_INK' : 'COMIC_INK'}
                    />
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
