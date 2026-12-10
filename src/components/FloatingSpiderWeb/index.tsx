import { useTheme } from 'styled-components'

import { FloatingSvg } from './styles'
import type { FloatingSpiderWebProps } from './types'

export const FloatingSpiderWeb = ({
  size = 150,
  opacity = 0.14,
  color,
  top,
  right,
  bottom,
  left,
  rotate = 0,
}: FloatingSpiderWebProps) => {
  const theme = useTheme()
  const strokeColor = color ?? theme.COLORS.COMIC_WEB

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
        stroke={strokeColor}
        strokeWidth='2'
        strokeLinecap='round'
      />
      <path
        d='M80 54 Q93 60 98 62 Q100 67 106 80 Q100 93 98 98 Q93 100 80 106 Q67 100 62 98 Q60 93 54 80 Q60 67 62 62 Q67 60 80 54 Z'
        stroke={strokeColor}
        strokeWidth='1.8'
        fill='none'
      />
      <path
        d='M80 30 Q105 42 115 45 Q118 55 130 80 Q118 105 115 115 Q105 118 80 130 Q55 118 45 115 Q42 105 30 80 Q42 55 45 45 Q55 42 80 30 Z'
        stroke={strokeColor}
        strokeWidth='1.8'
        fill='none'
      />
      <path
        d='M80 10 Q118 26 134 26 Q134 42 150 80 Q134 118 134 134 Q118 134 80 150 Q42 134 26 134 Q26 118 10 80 Q26 42 26 26 Q42 26 80 10 Z'
        stroke={strokeColor}
        strokeWidth='1.6'
        fill='none'
      />
    </FloatingSvg>
  )
}
