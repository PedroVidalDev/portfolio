import styled, { css, keyframes } from 'styled-components'
import type { HeaderItemTone } from './types'

import BrazilFlag from 'assets/languages/brazil.png'
import USFlag from 'assets/languages/eua.png'

export const HeaderSectionContainer = styled.header`
  position: fixed;
  display: flex;

  top: 0;
  left: 0;

  z-index: 1000;

  width: 100%;
  height: 64px;

  padding: 0 clamp(16px, 5vw, 64px);

  align-items: center;
  justify-content: space-between;

  background-color: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1px,
    transparent 1px
  );
  background-size: 10px 10px;
  border-bottom: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 0 5px 0 ${({ theme }) => theme.COLORS.COMIC_HEADER_SHADOW};
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
`

export const LogoButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;

  background: transparent;
  border: 0;
  cursor: pointer;
  padding: 2px 0;

  transition: transform 0.16s ease;

  &:hover {
    transform: rotate(-1.5deg) scale(1.03);
  }
`

export const BrandBadgeIcon = styled.img`
  width: 38px;
  height: 38px;
  object-fit: contain;
  filter: drop-shadow(2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW});
  transform: rotate(-4deg);
  transition: transform 0.16s ease;

  ${LogoButton}:hover & {
    transform: rotate(6deg) scale(1.08);
  }
`

export const IssueTag = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 2px 8px;

  background: ${({ theme }) => theme.COLORS.COMIC_RED};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_DARK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 18px;
  letter-spacing: 0.08em;
  line-height: 1.1;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-6deg);
`

export const TitleHeader = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(26px, 2.5vw, 34px);
  letter-spacing: 0.06em;
  line-height: 1;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
  text-shadow: 2px 2px 0
    ${({ theme }) =>
      theme.MODE === 'dark'
        ? theme.COLORS.COMIC_SHADOW
        : theme.COLORS.COMIC_YELLOW};

  span {
    color: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
    -webkit-text-stroke: 1px
      ${({ theme }) =>
        theme.MODE === 'dark'
          ? theme.COLORS.COMIC_ON_LIGHT
          : theme.COLORS.COMIC_BORDER};
    text-shadow: 2px 2px 0
      ${({ theme }) =>
        theme.MODE === 'dark'
          ? theme.COLORS.COMIC_ON_LIGHT
          : theme.COLORS.COMIC_SHADOW};
  }
`

const slideIn = keyframes`
  from {
    transform: translateY(-16px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
`

interface OptionsProps {
  $expanded: boolean
}

export const Options = styled.nav<OptionsProps>`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 960px) {
    position: fixed;
    flex-direction: column;
    justify-content: center;
    gap: 14px;

    top: 64px;
    left: 0;

    width: 100%;
    padding: 24px 20px;

    background-color: ${({ theme }) => theme.COLORS.COMIC_PAPER};
    background-image: radial-gradient(
      ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1px,
      transparent 1px
    );
    background-size: 10px 10px;
    border-bottom: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
    box-shadow: 0 8px 0 ${({ theme }) => theme.COLORS.COMIC_MENU_SHADOW};

    z-index: 1000;

    display: ${({ $expanded }) => ($expanded ? 'flex' : 'none')};
    animation: ${slideIn} 0.2s ease-out forwards;
  }
`

export const HeaderControls = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-left: 4px;

  @media (max-width: 960px) {
    margin-left: 0;
    margin-top: 4px;
  }
`

interface OptionProps {
  $selected: boolean
  $tone: HeaderItemTone
}

export const Option = styled.button<OptionProps>`
  cursor: pointer;
  padding: 7px 14px;

  ${({ theme, $selected, $tone }) => {
    const activeBg = theme.COLORS[$tone]
    const activeText =
      $tone === 'COMIC_RED' || $tone === 'COMIC_PURPLE'
        ? theme.COLORS.COMIC_ON_DARK
        : theme.COLORS.COMIC_ON_LIGHT

    return css`
      font-family: ${theme.FONTS.COMIC_DISPLAY};
      font-size: 19px;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      line-height: 1;

      color: ${$selected ? activeText : theme.COLORS.COMIC_INK};
      background: ${$selected ? activeBg : theme.COLORS.COMIC_PANEL};

      border: 3px solid ${theme.COLORS.COMIC_BORDER};
      box-shadow: ${$selected
        ? `4px 4px 0 ${theme.COLORS.COMIC_SHADOW}`
        : `2px 2px 0 ${theme.COLORS.COMIC_SHADOW}`};

      transform: ${$selected
        ? 'translate(-1px, -1px) rotate(-1.5deg)'
        : 'none'};

      &:hover {
        background: ${activeBg};
        color: ${activeText};
        transform: translate(-2px, -2px) rotate(-1.5deg);
        box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_SHADOW};
      }

      &:active {
        transform: translate(1px, 1px);
        box-shadow: 1px 1px 0 ${theme.COLORS.COMIC_SHADOW};
      }

      @media (max-width: 960px) {
        width: min(260px, 100%);
        padding: 10px 18px;
        font-size: 22px;
      }
    `
  }};

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;
`

export const ThemeToggleButton = styled.button<{ $isDark: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;

  width: 60px;
  height: 30px;
  padding: 0 7px;

  cursor: pointer;

  background: ${({ theme, $isDark }) =>
    $isDark ? theme.COLORS.COMIC_BADGE_BG : theme.COLORS.COMIC_PANEL};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.2s ease;

  &:hover {
    transform: translate(-2px, -2px) rotate(-2deg);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  &:active {
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const ThemeToggleThumb = styled.span<{ $isDark: boolean }>`
  position: absolute;
  top: 2px;
  left: 2px;

  width: 24px;
  height: 20px;

  background: ${({ theme, $isDark }) =>
    $isDark ? theme.COLORS.COMIC_PURPLE : theme.COLORS.COMIC_YELLOW};
  border: 2px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};

  transform: ${({ $isDark }) =>
    $isDark ? 'translateX(26px)' : 'translateX(0)'};
  transition:
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.2s ease;
`

export const ThemeToggleIcon = styled.span<{ $active: boolean }>`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  color: ${({ theme, $active }) =>
    $active
      ? theme.MODE === 'dark'
        ? theme.COLORS.COMIC_ON_DARK
        : theme.COLORS.COMIC_ON_LIGHT
      : theme.COLORS.COMIC_INK};
  opacity: ${({ $active }) => ($active ? 1 : 0.45)};
  transition:
    color 0.2s ease,
    opacity 0.2s ease;
`

export const LanguageSelector = styled.button<{ $language: string }>`
  cursor: pointer;

  width: 40px;
  height: 28px;

  background-image: ${({ $language }) =>
    $language === 'en' ? `url(${USFlag})` : `url(${BrazilFlag})`};

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease;

  &:hover {
    transform: translate(-2px, -2px) rotate(3deg);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  &:active {
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const MobileMenuIcon = styled.button`
  display: none;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  @media (max-width: 960px) {
    display: inline-flex;
    cursor: pointer;
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`
