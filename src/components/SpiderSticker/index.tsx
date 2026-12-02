import SpiderHangingImg from 'assets/comic/spider-hanging.png'
import SpiderSwingImg from 'assets/comic/spider-swing.png'

import { StickerImg } from './styles'
import type { SpiderStickerProps } from './types'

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
