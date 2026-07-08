import styled, { css } from 'styled-components'

import type { themes } from '@themes/'

interface ButtonContainerProps {
  $variant: 'primary' | 'secondary'
  $hide: boolean
  $color: keyof typeof themes.COLORS
}

export const ButtonContainer = styled.button<ButtonContainerProps>`
  display: ${({ $hide }) => ($hide ? 'none' : 'flex')};
  align-items: center;
  justify-content: center;

  width: fit-content !important;

  gap: 8px;
  padding: 12px 24px;

  border-radius: 8px;

  cursor: pointer;

  color: white;
  ${({ theme, $variant, $color }) => {
    const primaryBackground =
      $color === 'ACCENT_WARM'
        ? `linear-gradient(135deg, ${theme.COLORS.ACCENT_WARM} 0%, #ff9447 100%)`
        : $color === 'ACCENT_COOL'
          ? `linear-gradient(135deg, #1299a3 0%, ${theme.COLORS.ACCENT_COOL} 100%)`
          : `linear-gradient(135deg, #693cf7 0%, ${theme.COLORS.PRIMARY} 52%, #996fff 100%)`

    const buttonShadow =
      $color === 'ACCENT_WARM'
        ? `0 12px 24px rgba(255, 122, 26, 0.18)`
        : $color === 'ACCENT_COOL'
          ? `0 12px 24px rgba(51, 209, 220, 0.14)`
          : `0 12px 24px rgba(123, 77, 255, 0.18)`

    return css`
      font-size: ${theme.FONT_SIZE.SMALL};
      font-family: ${theme.FONTS.PRIMARY};
      font-weight: ${theme.FONT_WEIGHT.MEDIUM};

      background: ${$variant === 'primary' ? primaryBackground : 'transparent'};
      box-shadow: ${$variant === 'primary' ? buttonShadow : 'none'};

      border: 1px solid;
      border-color: ${$variant === 'primary'
        ? 'rgba(255, 255, 255, 0.08)'
        : theme.COLORS[$color]};
    `
  }};

  transition: transform 0.2s, filter 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.04);
  }

  @media (max-width: 1333px) {
    ${({ theme }) => css`
      font-size: ${theme.FONT_SIZE.XSMALL};
    `};
  }
`
