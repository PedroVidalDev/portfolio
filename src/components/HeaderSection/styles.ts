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
    rgba(17, 17, 17, 0.08) 1px,
    transparent 1px
  );
  background-size: 10px 10px;
  border-bottom: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 0 5px 0 rgba(17, 17, 17, 0.16);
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
  filter: drop-shadow(2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_INK});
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
  color: ${({ theme }) => theme.COLORS.GRAY_0};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 18px;
  letter-spacing: 0.08em;
  line-height: 1.1;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
  transform: rotate(-6deg);
`

export const TitleHeader = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(26px, 2.5vw, 34px);
  letter-spacing: 0.06em;
  line-height: 1;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
  text-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_YELLOW};

  span {
    color: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
    -webkit-text-stroke: 1px ${({ theme }) => theme.COLORS.COMIC_INK};
    text-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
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
      rgba(17, 17, 17, 0.09) 1px,
      transparent 1px
    );
    background-size: 10px 10px;
    border-bottom: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};
    box-shadow: 0 8px 0 rgba(17, 17, 17, 0.25);

    z-index: 1000;

    display: ${({ $expanded }) => ($expanded ? 'flex' : 'none')};
    animation: ${slideIn} 0.2s ease-out forwards;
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
        ? theme.COLORS.GRAY_0
        : theme.COLORS.COMIC_INK

    return css`
      font-family: ${theme.FONTS.COMIC_DISPLAY};
      font-size: 19px;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      line-height: 1;

      color: ${$selected ? activeText : theme.COLORS.COMIC_INK};
      background: ${$selected ? activeBg : theme.COLORS.COMIC_PANEL};

      border: 3px solid ${theme.COLORS.COMIC_INK};
      box-shadow: ${$selected
        ? `4px 4px 0 ${theme.COLORS.COMIC_INK}`
        : `2px 2px 0 ${theme.COLORS.COMIC_INK}`};

      transform: ${$selected
        ? 'translate(-1px, -1px) rotate(-1.5deg)'
        : 'none'};

      &:hover {
        background: ${activeBg};
        color: ${activeText};
        transform: translate(-2px, -2px) rotate(-1.5deg);
        box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_INK};
      }

      &:active {
        transform: translate(1px, 1px);
        box-shadow: 1px 1px 0 ${theme.COLORS.COMIC_INK};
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

export const LanguageSelector = styled.button<{ $language: string }>`
  cursor: pointer;

  width: 40px;
  height: 26px;

  margin-left: 4px;

  background-image: ${({ $language }) =>
    $language === 'en' ? `url(${USFlag})` : `url(${BrazilFlag})`};

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_INK};

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease;

  &:hover {
    transform: translate(-2px, -2px) rotate(3deg);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
  }

  &:active {
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
  }
`

export const MobileMenuIcon = styled.button`
  display: none;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_INK};

  @media (max-width: 960px) {
    display: inline-flex;
    cursor: pointer;
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
  }
`
