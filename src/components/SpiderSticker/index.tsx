import SpiderHangingImg from 'assets/comic/spider-hanging.png'
import SpiderHangingSymbioteImg from 'assets/comic/spider-hanging-symbiote.png'
import SpiderSwingImg from 'assets/comic/spider-swing.png'
import SpiderSwingSymbioteImg from 'assets/comic/spider-swing-symbiote.png'
import { useThemeContext } from 'contexts/ThemeContext'

import { StickerImg } from './styles'
import type { SpiderStickerProps } from './types'

export const SpiderSticker = ({
  variant,
  width = 110,
  flip = false,
  className,
  style,
}: SpiderStickerProps) => {
  const { isDarkMode } = useThemeContext()

  const imageSrc =
    variant === 'hanging'
      ? isDarkMode
        ? SpiderHangingSymbioteImg
        : SpiderHangingImg
      : isDarkMode
        ? SpiderSwingSymbioteImg
        : SpiderSwingImg

  return (
    <StickerImg
      src={imageSrc}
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
