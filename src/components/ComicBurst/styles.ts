import styled, { css, keyframes } from 'styled-components'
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

const VARIANT_COLORS: Record<
  ComicBurstVariant,
  { fill: string; text: string; stroke: string }
> = {
  yellow: {
    fill: '#ffd43b',
    text: '#ff3b30',
    stroke: '#111111',
  },
  red: {
    fill: '#ff3b30',
    text: '#ffe45e',
    stroke: '#111111',
  },
  cyan: {
    fill: '#00c2ff',
    text: '#ffffff',
    stroke: '#111111',
  },
  purple: {
    fill: '#7b4dff',
    text: '#ffd43b',
    stroke: '#111111',
  },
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
    fill: #111111;
  }

  .burst-shape {
    fill: ${({ $variant }) => VARIANT_COLORS[$variant].fill};
    stroke: #111111;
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

  ${({ theme, $variant, $size }) => css`
    font-family: ${theme.FONTS.COMIC_DISPLAY};
    font-size: ${SIZE_MAP[$size].fontSize};
    letter-spacing: 0.06em;
    line-height: 0.95;
    color: ${VARIANT_COLORS[$variant].text};
    -webkit-text-stroke: 1.5px ${VARIANT_COLORS[$variant].stroke};
    text-shadow: 2.5px 2.5px 0 #111111;
    text-transform: uppercase;
    transform: rotate(-4deg);
  `}
`
