import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled, { css } from 'styled-components'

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

const BoardFrame = styled.div<{ $compact?: boolean }>`
  width: ${({ $compact }) => ($compact ? '370px' : '980px')};
  height: ${({ $compact }) => ($compact ? '540px' : '600px')};
  padding: ${({ $compact }) => ($compact ? '16px' : '24px 28px')};
  display: flex;
  flex-direction: column;
  gap: ${({ $compact }) => ($compact ? '12px' : '16px')};
  border-radius: 18px;
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  background:
    radial-gradient(
      circle at 12% 10%,
      rgba(123, 77, 255, 0.22),
      transparent 42%
    ),
    radial-gradient(
      circle at 90% 88%,
      rgba(255, 122, 26, 0.14),
      transparent 36%
    ),
    linear-gradient(
      155deg,
      rgba(16, 12, 34, 0.94) 0%,
      rgba(8, 6, 19, 0.96) 100%
    );
  border: 1px solid rgba(183, 140, 255, 0.34);
  box-shadow:
    inset 0 0 36px rgba(123, 77, 255, 0.12),
    0 0 28px rgba(123, 77, 255, 0.18);
  overflow: hidden;
  user-select: text;
`

const BoardTopBar = styled.div<{ $compact?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px dashed rgba(183, 140, 255, 0.25);
  flex-wrap: ${({ $compact }) => ($compact ? 'wrap' : 'nowrap')};
`

const BoardHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`

const BoardTag = styled.span`
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.LIGHT_PRIMARY};
`

const BoardTitle = styled.h2<{ $compact?: boolean }>`
  font-size: ${({ $compact }) => ($compact ? '20px' : '26px')};
  font-weight: 700;
  line-height: 1.15;
  color: ${({ theme }) => theme.COLORS.GRAY_0};

  span {
    color: ${({ theme }) => theme.COLORS.ACCENT_WARM};
  }
`

const TabsRow = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ $compact }) => ($compact ? '6px' : '10px')};
`

const TabButton = styled.button<{ $active: boolean; $compact?: boolean }>`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: ${({ $compact }) => ($compact ? 'center' : 'flex-start')};
  gap: ${({ $compact }) => ($compact ? '6px' : '10px')};
  padding: ${({ $compact }) => ($compact ? '9px 6px' : '10px 14px')};
  border-radius: 12px;
  text-align: left;
  transition: all 0.2s ease;
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};

  ${({ $active, theme }) =>
    $active
      ? css`
          background: rgba(255, 122, 26, 0.16);
          border: 1px solid rgba(255, 122, 26, 0.65);
          color: ${theme.COLORS.GRAY_0};
          box-shadow: 0 0 18px rgba(255, 122, 26, 0.16);
        `
      : css`
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(183, 140, 255, 0.18);
          color: ${theme.COLORS.GRAY_300};

          &:hover {
            border-color: rgba(183, 140, 255, 0.45);
            background: rgba(123, 77, 255, 0.12);
          }
        `}
`

const TabIndex = styled.span<{ $active: boolean }>`
  font-size: 11px;
  font-weight: 700;
  color: ${({ $active, theme }) =>
    $active ? theme.COLORS.ACCENT_WARM : theme.COLORS.LIGHT_PRIMARY};
`

const TabCopy = styled.div<{ $compact?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-size: ${({ $compact }) => ($compact ? '11.5px' : '13px')};
    font-weight: 600;
    color: inherit;
  }
`

const BoardScrollBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
  overscroll-behavior: contain;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;

  section,
  article,
  div {
    max-width: 100%;
  }
`

const BoardFooterNote = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: ${({ theme }) => theme.COLORS.GRAY_500};
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`

interface WhiteboardExperiencePanelProps {
  compact?: boolean
}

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
          <BoardTag>
            {lang === 'pt'
              ? 'Lousa Interativa • Trajetória'
              : 'Interactive Whiteboard • Journey'}
          </BoardTag>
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
