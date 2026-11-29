import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import File from 'assets/docs/Pedro Vidal.pdf'
import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { useLanguageContext } from 'contexts/LanguageContext'
import { RightSection } from 'pages/ExperienceSection/components/RightSection'
import {
  EXPERIENCE_RESUME_LABEL,
  EXPERIENCE_SECTIONS,
  type ExperienceSectionValue,
} from 'pages/ExperienceSection/consts'

import { BOARD_TAG_LABEL } from './consts'
import {
  BoardFooterNote,
  BoardFrame,
  BoardHeading,
  BoardScrollBody,
  BoardTag,
  BoardTitle,
  BoardTopBar,
  TabButton,
  TabCopy,
  TabIndex,
  TabsRow,
} from './styles'
import type { WhiteboardExperiencePanelProps } from './types'

export const WhiteboardExperiencePanel = ({
  compact = false,
}: WhiteboardExperiencePanelProps) => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = (currentLang === 'en' ? 'en' : 'pt') as 'en' | 'pt'

  const [selectedItem, setSelectedItem] =
    useState<ExperienceSectionValue>('experience')

  const activeSection =
    EXPERIENCE_SECTIONS.find((s) => s.value === selectedItem) ??
    EXPERIENCE_SECTIONS[0]

  return (
    <BoardFrame $compact={compact}>
      <BoardTopBar $compact={compact}>
        <BoardHeading>
          <BoardTag>{BOARD_TAG_LABEL[lang]}</BoardTag>
          <BoardTitle $compact={compact}>
            {t('experience.experienceTitle.part1')}{' '}
            <span>{t('experience.experienceTitle.part2')}</span>
          </BoardTitle>
        </BoardHeading>

        <Button
          icon='FaFile'
          type='primary'
          label={EXPERIENCE_RESUME_LABEL[lang]}
          color='ACCENT_WARM'
          onClick={() => window.open(File, '_blank')}
        />
      </BoardTopBar>

      <TabsRow $compact={compact}>
        {EXPERIENCE_SECTIONS.map((section, idx) => {
          const active = section.value === selectedItem
          return (
            <TabButton
              key={section.value}
              type='button'
              $active={active}
              $compact={compact}
              onClick={() => setSelectedItem(section.value)}
            >
              <Icon
                name={section.icon}
                size={compact ? 14 : 18}
                color={active ? 'ACCENT_WARM' : 'LIGHT_PRIMARY'}
              />
              <TabCopy $compact={compact}>
                {!compact && (
                  <TabIndex $active={active}>
                    {String(idx + 1).padStart(2, '0')} •{' '}
                    {section.panelLabel[lang]}
                  </TabIndex>
                )}
                <strong>{section.title[lang]}</strong>
              </TabCopy>
            </TabButton>
          )
        })}
      </TabsRow>

      <BoardScrollBody className='embedded-scrollable'>
        <RightSection selectedExperienceItem={selectedItem} />
      </BoardScrollBody>

      {!compact && (
        <BoardFooterNote>
          <span>{activeSection.panelDescription[lang]}</span>
        </BoardFooterNote>
      )}
    </BoardFrame>
  )
}
