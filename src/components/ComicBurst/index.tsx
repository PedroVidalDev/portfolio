import { BURST_PATHS } from './consts'
import { BurstButton, BurstLabel, BurstSvg } from './styles'
import type { ComicBurstProps } from './types'

export type { ComicBurstProps, ComicBurstVariant } from './types'

export const ComicBurst = ({
  text,
  variant = 'yellow',
  rotation = -8,
  size = 'md',
  onClick,
  className,
  ariaLabel,
}: ComicBurstProps) => {
  const path =
    variant === 'cyan' || variant === 'purple'
      ? BURST_PATHS.jagged
      : BURST_PATHS.spiky

  return (
    <BurstButton
      type='button'
      $variant={variant}
      $rotation={rotation}
      $size={size}
      onClick={onClick}
      className={className}
      aria-label={ariaLabel ?? text}
    >
      <BurstSvg viewBox='0 0 220 175' aria-hidden='true'>
        <path className='burst-shadow' d={path} transform='translate(5 6)' />
        <path className='burst-shape' d={path} />
      </BurstSvg>
      <BurstLabel $variant={variant} $size={size}>
        {text}
      </BurstLabel>
    </BurstButton>
  )
}
