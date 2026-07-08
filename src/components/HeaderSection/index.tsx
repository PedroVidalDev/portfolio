import { useTranslation } from 'react-i18next'

import {
  HeaderSectionContainer,
  LanguageSelector,
  MobileMenuIcon,
  Option,
  Options,
  TitleHeader,
} from './styles'
import { useLanguageContext } from 'contexts/LanguageContext'
import { FaBars } from 'react-icons/fa6'
import { useState } from 'react'

const HEADER_ITEMS = [
  {
    id: 'home',
    labelKey: 'header.option1',
    tone: 'PRIMARY',
  },
  {
    id: 'experience',
    labelKey: 'header.option2',
    tone: 'PRIMARY',
  },
  {
    id: 'projects',
    labelKey: 'header.option4',
    tone: 'PRIMARY',
  },
  {
    id: 'contact',
    labelKey: 'header.option5',
    tone: 'PRIMARY',
  },
] as const

export type HeaderSectionId = (typeof HEADER_ITEMS)[number]['id']
export type HeaderItemTone = (typeof HEADER_ITEMS)[number]['tone']

interface HeaderSectionProps {
  currentSection: HeaderSectionId
  onNavigate: (sectionId: HeaderSectionId) => void
}

export const HeaderSection = (props: HeaderSectionProps) => {
  const { currentSection, onNavigate } = props
  const { t } = useTranslation()

  const { currentLang, changeLanguage } = useLanguageContext()

  const [menuExpanded, setMenuExpanded] = useState(false)

  const handleMenu = (sectionId?: HeaderSectionId) => {
    if (sectionId) {
      onNavigate(sectionId)
    }

    if (menuExpanded) {
      setMenuExpanded(false)
    }
  }

  return (
    <HeaderSectionContainer>
      <TitleHeader>
        <span>{t('header.headerTitle.part1')}</span>
        {t('header.headerTitle.part2')}
      </TitleHeader>
      <MobileMenuIcon
        type='button'
        aria-label='Toggle navigation menu'
        onClick={() => setMenuExpanded(!menuExpanded)}
      >
        <FaBars size={24} color='#FFFFFF' />
      </MobileMenuIcon>
      <Options $expanded={menuExpanded}>
        {HEADER_ITEMS.map((item) => (
          <Option
            key={item.id}
            type='button'
            $selected={currentSection === item.id}
            $tone={item.tone}
            onClick={() => handleMenu(item.id)}
          >
            {t(item.labelKey)}
          </Option>
        ))}
        <LanguageSelector
          aria-label='Change language'
          $language={currentLang}
          onClick={() => {
            changeLanguage(currentLang === 'en' ? 'pt' : 'en')
            handleMenu()
          }}
        />
      </Options>
    </HeaderSectionContainer>
  )
}
