import { useTranslation } from 'react-i18next'
import { FaBars, FaXmark } from 'react-icons/fa6'

import BrandIcon from 'assets/icon.png'

import { HEADER_ITEMS } from './consts'
import { useHeaderSection } from './hooks/useHeaderSection'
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
import type { HeaderSectionProps } from './types'

export type { HeaderItemTone, HeaderSectionId } from './types'

export const HeaderSection = ({
  currentSection,
  onNavigate,
}: HeaderSectionProps) => {
  const { t } = useTranslation()
  const {
    currentLang,
    menuExpanded,
    handleMenu,
    handleToggleLanguage,
    handleToggleMenu,
  } = useHeaderSection({ onNavigate })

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
        onClick={handleToggleMenu}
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
          onClick={handleToggleLanguage}
        />
      </Options>
    </HeaderSectionContainer>
  )
}
