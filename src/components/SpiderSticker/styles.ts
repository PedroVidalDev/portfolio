import styled, { css, keyframes } from 'styled-components'
import type { SpiderStickerVariant } from './types'

const webSway = keyframes`
  0%, 100% {
    transform: rotate(-4deg);
  }
  50% {
    transform: rotate(4deg);
  }
`

const webSwingFloat = keyframes`
  0%, 100% {
    transform: translateY(0px) rotate(-4deg);
  }
  50% {
    transform: translateY(-8px) rotate(2deg);
  }
`

export const StickerImg = styled.img<{
  $variant: SpiderStickerVariant
  $width: number
  $flip?: boolean
}>`
  position: absolute;
  z-index: 8;
  pointer-events: none;
  user-select: none;

  width: ${({ $width }) => `${$width}px`};
  height: auto;

  filter: drop-shadow(
    4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_DROP_SHADOW}
  );

  ${({ $variant }) =>
    $variant === 'hanging'
      ? css`
          transform-origin: top center;
          animation: ${webSway} 4.2s ease-in-out infinite;
        `
      : css`
          animation: ${webSwingFloat} 3.6s ease-in-out infinite;
        `}

  ${({ $flip }) =>
    $flip &&
    css`
      scale: -1 1;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`
