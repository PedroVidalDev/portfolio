import styled, { css, keyframes } from 'styled-components'

import SpiderHangingImg from 'assets/comic/spider-hanging.png'
import SpiderSwingImg from 'assets/comic/spider-swing.png'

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

const StickerImg = styled.img<{
  $variant: 'hanging' | 'swing'
  $width: number
  $flip?: boolean
}>`
  position: absolute;
  z-index: 8;
  pointer-events: none;
  user-select: none;

  width: ${({ $width }) => `${$width}px`};
  height: auto;

  filter: drop-shadow(4px 4px 0 rgba(17, 17, 17, 0.85));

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

interface SpiderStickerProps {
  variant: 'hanging' | 'swing'
  width?: number
  flip?: boolean
  className?: string
  style?: React.CSSProperties
}

export const SpiderSticker = ({
  variant,
  width = 110,
  flip = false,
  className,
  style,
}: SpiderStickerProps) => {
  return (
    <StickerImg
      src={variant === 'hanging' ? SpiderHangingImg : SpiderSwingImg}
      alt=''
      aria-hidden='true'
      $variant={variant}
      $width={width}
      $flip={flip}
      className={className}
      style={style}
    />
  )
}
