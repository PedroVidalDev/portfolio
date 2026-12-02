import styled from 'styled-components'

type CornerPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

interface SpiderWebDecorProps {
  corner?: CornerPosition
  size?: number
  opacity?: number
  color?: string
}

interface FloatingWebProps {
  size?: number
  opacity?: number
  color?: string
  top?: string
  right?: string
  bottom?: string
  left?: string
  rotate?: number
}

const CornerSvg = styled.svg<{
  $corner: CornerPosition
  $size: number
  $opacity: number
}>`
  position: absolute;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  opacity: ${({ $opacity }) => $opacity};
  pointer-events: none;
  z-index: 1;

  ${({ $corner }) => {
    switch ($corner) {
      case 'top-left':
        return 'top: 0; left: 0; transform: none;'
      case 'top-right':
        return 'top: 0; right: 0; transform: scaleX(-1);'
      case 'bottom-left':
        return 'bottom: 0; left: 0; transform: scaleY(-1);'
      case 'bottom-right':
        return 'bottom: 0; right: 0; transform: scale(-1, -1);'
    }
  }}
`

const FloatingSvg = styled.svg<{
  $size: number
  $opacity: number
  $top?: string
  $right?: string
  $bottom?: string
  $left?: string
  $rotate: number
}>`
  position: absolute;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  opacity: ${({ $opacity }) => $opacity};
  pointer-events: none;
  z-index: 1;

  ${({ $top }) => ($top ? `top: ${$top};` : '')}
  ${({ $right }) => ($right ? `right: ${$right};` : '')}
  ${({ $bottom }) => ($bottom ? `bottom: ${$bottom};` : '')}
  ${({ $left }) => ($left ? `left: ${$left};` : '')}
  transform: rotate(${({ $rotate }) => `${$rotate}deg`});
`

export const SpiderWebDecor = ({
  corner = 'top-left',
  size = 110,
  opacity = 0.2,
  color = '#111111',
}: SpiderWebDecorProps) => {
  return (
    <CornerSvg
      viewBox='0 0 120 120'
      fill='none'
      aria-hidden='true'
      $corner={corner}
      $size={size}
      $opacity={opacity}
    >
      <path
        d='M0 0 L118 8 M0 0 L106 44 M0 0 L82 82 M0 0 L44 106 M0 0 L8 118'
        stroke={color}
        strokeWidth='2.4'
        strokeLinecap='round'
      />
      <path
        d='M28 2 Q24 14 25 11 Q17 20 19 19 Q12 25 11 25 Q4 27 2 28'
        stroke={color}
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M56 4 Q48 22 50 21 Q38 38 39 39 Q22 48 21 50 Q8 54 4 56'
        stroke={color}
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M86 6 Q74 32 76 32 Q58 58 58 58 Q32 74 32 76 Q14 82 6 86'
        stroke={color}
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M114 8 Q98 42 100 42 Q78 78 78 78 Q42 98 42 100 Q18 108 8 114'
        stroke={color}
        strokeWidth='1.8'
        fill='none'
      />
    </CornerSvg>
  )
}

export const FloatingSpiderWeb = ({
  size = 150,
  opacity = 0.14,
  color = '#111111',
  top,
  right,
  bottom,
  left,
  rotate = 0,
}: FloatingWebProps) => {
  return (
    <FloatingSvg
      viewBox='0 0 160 160'
      fill='none'
      aria-hidden='true'
      $size={size}
      $opacity={opacity}
      $top={top}
      $right={right}
      $bottom={bottom}
      $left={left}
      $rotate={rotate}
    >
      <path
        d='M80 6 L80 154 M6 80 L154 80 M24 24 L136 136 M136 24 L24 136'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
      />
      <path
        d='M80 54 Q93 60 98 62 Q100 67 106 80 Q100 93 98 98 Q93 100 80 106 Q67 100 62 98 Q60 93 54 80 Q60 67 62 62 Q67 60 80 54 Z'
        stroke={color}
        strokeWidth='1.8'
        fill='none'
      />
      <path
        d='M80 30 Q105 42 115 45 Q118 55 130 80 Q118 105 115 115 Q105 118 80 130 Q55 118 45 115 Q42 105 30 80 Q42 55 45 45 Q55 42 80 30 Z'
        stroke={color}
        strokeWidth='1.8'
        fill='none'
      />
      <path
        d='M80 10 Q118 26 134 26 Q134 42 150 80 Q134 118 134 134 Q118 134 80 150 Q42 134 26 134 Q26 118 10 80 Q26 42 26 26 Q42 26 80 10 Z'
        stroke={color}
        strokeWidth='1.6'
        fill='none'
      />
    </FloatingSvg>
  )
}
