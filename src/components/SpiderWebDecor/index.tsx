import { useTheme } from 'styled-components'

import { CornerSvg } from './styles'
import type { SpiderWebDecorProps } from './types'

export const SpiderWebDecor = ({
  corner = 'top-left',
  size = 110,
  opacity = 0.2,
  color,
}: SpiderWebDecorProps) => {
  const theme = useTheme()
  const strokeColor = color ?? theme.COLORS.COMIC_WEB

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
        stroke={strokeColor}
        strokeWidth='2.4'
        strokeLinecap='round'
      />
      <path
        d='M28 2 Q24 14 25 11 Q17 20 19 19 Q12 25 11 25 Q4 27 2 28'
        stroke={strokeColor}
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M56 4 Q48 22 50 21 Q38 38 39 39 Q22 48 21 50 Q8 54 4 56'
        stroke={strokeColor}
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M86 6 Q74 32 76 32 Q58 58 58 58 Q32 74 32 76 Q14 82 6 86'
        stroke={strokeColor}
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M114 8 Q98 42 100 42 Q78 78 78 78 Q42 98 42 100 Q18 108 8 114'
        stroke={strokeColor}
        strokeWidth='1.8'
        fill='none'
      />
    </CornerSvg>
  )
}
