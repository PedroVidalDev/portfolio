import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import File from 'assets/docs/Pedro Vidal.pdf'
import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { Title } from 'components/Title/styles'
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
  ExperienceContainer,
  ExperienceContentHeader,
  ExperienceContentPanel,
  ExperienceHero,
  ExperienceHeroCopy,
  ExperienceIntro,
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
  ExperiencePanelDescription,
  ExperiencePanelEyebrow,
  ExperiencePanelTitle,
} from './styles'

export const ExperienceSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()

  const lang = currentLang as 'en' | 'pt'

  const [selectedExperienceItem, setSelectedExperienceItem] =
    useState<ExperienceSectionValue>('experience')

  const currentSection =
    EXPERIENCE_SECTIONS.find(
      (section) => section.value === selectedExperienceItem,
    ) ?? EXPERIENCE_SECTIONS[0]

  return (
    <ExperienceContainer id='experience'>
      <ExperienceHero>
        <ExperienceHeroCopy>
          <Title>
            {t('experience.experienceTitle.part1')}{' '}
            <span>{t('experience.experienceTitle.part2')}</span>
          </Title>
          <ExperienceIntro>{EXPERIENCE_SECTION_INTRO[lang]}</ExperienceIntro>
        </ExperienceHeroCopy>

        <ExperienceActions>
          <Button
            icon='FaFile'
            type='primary'
            label={EXPERIENCE_RESUME_LABEL[lang]}
            color='ACCENT_WARM'
            onClick={() => window.open(File, '_blank')}
          />
        </ExperienceActions>
      </ExperienceHero>

      <ExperienceNavigationGrid>
        {EXPERIENCE_SECTIONS.map((section, index) => {
          const isSelected = selectedExperienceItem === section.value

          return (
            <ExperienceNavigationCard
              key={section.value}
              type='button'
              $selected={isSelected}
              onClick={() => setSelectedExperienceItem(section.value)}
            >
              <ExperienceNavigationTop>
                <ExperienceNavigationMeta>
                  <ExperienceNavigationIndex>
                    {String(index + 1).padStart(2, '0')}
                  </ExperienceNavigationIndex>
                  <ExperienceNavigationIcon $selected={isSelected}>
                    <Icon
                      name={section.icon}
                      size={22}
                      color={isSelected ? 'ACCENT_WARM' : 'GRAY_0'}
                    />
                  </ExperienceNavigationIcon>
                </ExperienceNavigationMeta>

                <ExperienceNavigationArrow $selected={isSelected}>
                  <Icon
                    name='FaArrowRight'
                    size={14}
                    color={isSelected ? 'ACCENT_WARM' : 'GRAY_500'}
                  />
                </ExperienceNavigationArrow>
              </ExperienceNavigationTop>

              <ExperienceNavigationContent>
                <ExperienceNavigationTitle>
                  {section.title[lang]}
                </ExperienceNavigationTitle>
                <ExperienceNavigationDescription>
                  {section.description[lang]}
                </ExperienceNavigationDescription>
              </ExperienceNavigationContent>
            </ExperienceNavigationCard>
          )
        })}
      </ExperienceNavigationGrid>

      <ExperienceContentPanel>
        <ExperienceContentHeader>
          <ExperiencePanelEyebrow>
            {currentSection.panelLabel[lang]}
          </ExperiencePanelEyebrow>
          <ExperiencePanelTitle>
            {currentSection.title[lang]}
          </ExperiencePanelTitle>
          <ExperiencePanelDescription>
            {currentSection.panelDescription[lang]}
          </ExperiencePanelDescription>
        </ExperienceContentHeader>

        <RightSection selectedExperienceItem={selectedExperienceItem} />
      </ExperienceContentPanel>
    </ExperienceContainer>
  )
}
