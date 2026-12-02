import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaBars, FaXmark } from 'react-icons/fa6'

import BrandIcon from 'assets/icon.png'
import { useLanguageContext } from 'contexts/LanguageContext'

import {
  BrandBadgeIcon,
  HeaderSectionContainer,
  IssueTag,
  LanguageSelector,
  LogoButton,
  MobileMenuIcon,
  Option,
  Options,
  TitleHeader,
} from './styles'

const HEADER_ITEMS = [
  {
    id: 'home',
    labelKey: 'header.option1',
    tone: 'COMIC_YELLOW',
  },
  {
    id: 'experience',
    labelKey: 'header.option2',
    tone: 'COMIC_CYAN',
  },
  {
    id: 'projects',
    labelKey: 'header.option4',
    tone: 'COMIC_RED',
  },
  {
    id: 'contact',
    labelKey: 'header.option5',
    tone: 'COMIC_PURPLE',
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
      <LogoButton
        type='button'
        aria-label='Pedro Vidal Home'
        onClick={() => handleMenu('home')}
      >
        <BrandBadgeIcon src={BrandIcon} alt='PV Comic Icon' />
        <IssueTag>#01</IssueTag>
        <TitleHeader>
          <span>{t('header.headerTitle.part1')}</span>
          {t('header.headerTitle.part2')}
        </TitleHeader>
      </LogoButton>

      <MobileMenuIcon
        type='button'
        aria-label='Toggle navigation menu'
        onClick={() => setMenuExpanded(!menuExpanded)}
      >
        {menuExpanded ? (
          <FaXmark size={20} color='#111111' />
        ) : (
          <FaBars size={20} color='#111111' />
        )}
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
          type='button'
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
