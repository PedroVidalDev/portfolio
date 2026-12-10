import styled, { css, keyframes } from 'styled-components'
import type { AppTheme } from 'themes'
import type { ComicBurstVariant } from './types'

const popWiggle = keyframes`
  0% {
    transform: rotate(var(--burst-rot)) scale(1);
  }
  35% {
    transform: rotate(calc(var(--burst-rot) - 6deg)) scale(1.14);
  }
  70% {
    transform: rotate(calc(var(--burst-rot) + 4deg)) scale(1.06);
  }
  100% {
    transform: rotate(var(--burst-rot)) scale(1.08);
  }
`

const getVariantColors = (theme: AppTheme, variant: ComicBurstVariant) => {
  if (theme.MODE === 'dark') {
    const darkVariants: Record<
      ComicBurstVariant,
      { fill: string; text: string; stroke: string; shapeStroke: string }
    > = {
      yellow: {
        fill: '#dfe6ff',
        text: '#7b4dff',
        stroke: '#0b0d17',
        shapeStroke: '#0b0d17',
      },
      red: {
        fill: '#7b4dff',
        text: '#f5f7ff',
        stroke: '#0b0d17',
        shapeStroke: '#cfd7f7',
      },
      cyan: {
        fill: '#33d1dc',
        text: '#f5f7ff',
        stroke: '#0b0d17',
        shapeStroke: '#0b0d17',
      },
      purple: {
        fill: '#171b2e',
        text: '#33d1dc',
        stroke: '#0b0d17',
        shapeStroke: '#cfd7f7',
      },
    }

    return darkVariants[variant]
  }

  const lightVariants: Record<
    ComicBurstVariant,
    { fill: string; text: string; stroke: string; shapeStroke: string }
  > = {
    yellow: {
      fill: '#ffd43b',
      text: '#ff3b30',
      stroke: '#111111',
      shapeStroke: '#111111',
    },
    red: {
      fill: '#ff3b30',
      text: '#ffe45e',
      stroke: '#111111',
      shapeStroke: '#111111',
    },
    cyan: {
      fill: '#00c2ff',
      text: '#ffffff',
      stroke: '#111111',
      shapeStroke: '#111111',
    },
    purple: {
      fill: '#7b4dff',
      text: '#ffd43b',
      stroke: '#111111',
      shapeStroke: '#111111',
    },
  }

  return lightVariants[variant]
}

const SIZE_MAP = {
  sm: { width: '112px', height: '88px', fontSize: '20px' },
  md: { width: '150px', height: '118px', fontSize: '27px' },
  lg: { width: '176px', height: '138px', fontSize: '32px' },
}

export const BurstButton = styled.button<{
  $variant: ComicBurstVariant
  $rotation: number
  $size: 'sm' | 'md' | 'lg'
}>`
  --burst-rot: ${({ $rotation }) => `${$rotation}deg`};

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: ${({ $size }) => SIZE_MAP[$size].width};
  height: ${({ $size }) => SIZE_MAP[$size].height};

  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  user-select: none;

  transform: rotate(var(--burst-rot));
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    animation: ${popWiggle} 0.32s ease forwards;
  }

  &:active {
    transform: rotate(var(--burst-rot)) scale(0.94);
  }

  .burst-shadow {
    fill: ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  .burst-shape {
    fill: ${({ theme, $variant }) => getVariantColors(theme, $variant).fill};
    stroke: ${({ theme, $variant }) =>
      getVariantColors(theme, $variant).shapeStroke};
    stroke-width: 6;
    stroke-linejoin: miter;
  }
`

export const BurstSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
`

export const BurstLabel = styled.span<{
  $variant: ComicBurstVariant
  $size: 'sm' | 'md' | 'lg'
}>`
  position: relative;
  z-index: 2;

  ${({ theme, $variant, $size }) => {
    const colors = getVariantColors(theme, $variant)
    return css`
      font-family: ${theme.FONTS.COMIC_DISPLAY};
      font-size: ${SIZE_MAP[$size].fontSize};
      letter-spacing: 0.06em;
      line-height: 0.95;
      color: ${colors.text};
      -webkit-text-stroke: 1.5px ${colors.stroke};
      text-shadow: 2.5px 2.5px 0 ${theme.COLORS.COMIC_ON_LIGHT};
      text-transform: uppercase;
      transform: rotate(-4deg);
    `
  }}
`
