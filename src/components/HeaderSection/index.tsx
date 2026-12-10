import { useTranslation } from 'react-i18next'
import { FaBars, FaSpider, FaSun, FaXmark } from 'react-icons/fa6'
import { useTheme } from 'styled-components'

import BrandIcon from 'assets/icon.png'
import BrandIconSymbiote from 'assets/icon-symbiote.png'

import { HEADER_ITEMS } from './consts'
import { useHeaderSection } from './hooks/useHeaderSection'
import {
  BrandBadgeIcon,
  HeaderControls,
  HeaderSectionContainer,
  IssueTag,
  LanguageSelector,
  LogoButton,
  MobileMenuIcon,
  Option,
  Options,
  ThemeToggleButton,
  ThemeToggleIcon,
  ThemeToggleThumb,
  TitleHeader,
} from './styles'
import type { HeaderSectionProps } from './types'

export type { HeaderItemTone, HeaderSectionId } from './types'

export const HeaderSection = ({
  currentSection,
  onNavigate,
}: HeaderSectionProps) => {
  const { t } = useTranslation()
  const theme = useTheme()
  const {
    currentLang,
    isDarkMode,
    menuExpanded,
    handleMenu,
    handleToggleLanguage,
    handleToggleTheme,
    handleToggleMenu,
  } = useHeaderSection({ onNavigate })

  const themeToggleLabel = isDarkMode
    ? t('header.themeToggle.toLight')
    : t('header.themeToggle.toDark')

  return (
    <HeaderSectionContainer>
      <LogoButton
        type='button'
        aria-label='Pedro Vidal Home'
        onClick={() => handleMenu('home')}
      >
        <BrandBadgeIcon
          src={isDarkMode ? BrandIconSymbiote : BrandIcon}
          alt='PV Comic Icon'
        />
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
          <FaXmark size={20} color={theme.COLORS.COMIC_ON_LIGHT} />
        ) : (
          <FaBars size={20} color={theme.COLORS.COMIC_ON_LIGHT} />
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

        <HeaderControls>
          <ThemeToggleButton
            type='button'
            role='switch'
            aria-checked={isDarkMode}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            $isDark={isDarkMode}
            onClick={handleToggleTheme}
          >
            <ThemeToggleThumb $isDark={isDarkMode} />
            <ThemeToggleIcon $active={!isDarkMode}>
              <FaSun size={12} />
            </ThemeToggleIcon>
            <ThemeToggleIcon $active={isDarkMode}>
              <FaSpider size={13} />
            </ThemeToggleIcon>
          </ThemeToggleButton>

          <LanguageSelector
            type='button'
            aria-label='Change language'
            $language={currentLang}
            onClick={handleToggleLanguage}
          />
        </HeaderControls>
      </Options>
    </HeaderSectionContainer>
  )
}
